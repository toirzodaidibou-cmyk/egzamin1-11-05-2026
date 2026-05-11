import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Client, UserResponse } from '../types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  tagTypes: ['Client'],
  endpoints: (builder) => ({
    getClients: builder.query<{ users: Client[] }, void>({
      query: () => '/users',
      providesTags: ['Client'],
      transformResponse: (response: { users: UserResponse[] }) => ({
        users: response.users.map((user) => ({
          id: user.id,
          fullName: `${user.firstName} ${user.lastName}`,
          email: user.email,
          avatar: user.image,
          phone: user.phone,
          company: user.company.name,
          companyAdress: user.company.address.city,
          age: user.age,
        })),
      }),
    }),
    getClientById: builder.query<Client, string | number>({
      async queryFn(id, _queryApi, _extraOptions, fetchWithBQ) {
        // First, check if we already have this user in our local getClients cache.
        // This is crucial because DummyJSON assigns ID 209 to newly added users but doesn't save them,
        // so a network request for /users/209 will fail with 404.
        const state = _queryApi.getState() as any;
        const clientsCache = api.endpoints.getClients.select()(state);
        const found = clientsCache?.data?.users?.find((u: Client) => String(u.id) === String(id));
        
        if (found) {
          return { data: found };
        }

        // If not in cache (e.g., page was refreshed directly on the profile), try network
        const result = await fetchWithBQ(`/users/${id}`);
        if (result.error) return { error: result.error as any };

        const user = result.data as UserResponse;
        return {
          data: {
            id: user.id,
            fullName: `${user.firstName} ${user.lastName}`,
            email: user.email,
            avatar: user.image,
            phone: user.phone,
            company: user.company?.name || '',
            companyAdress: user.company?.address?.city || '',
            age: user.age,
          },
        };
      },
      providesTags: (result, error, id) => [{ type: 'Client', id }],
    }),
    deleteClient: builder.mutation<void, string | number>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          api.util.updateQueryData('getClients', undefined, (draft) => {
            draft.users = draft.users.filter((u) => u.id !== id);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
    addClient: builder.mutation<Client, Partial<Client>>({
      query: (newClient) => ({
        url: '/users/add',
        method: 'POST',
        body: newClient,
      }),
      async onQueryStarted(newClient, { dispatch, queryFulfilled }) {
        try {
          const { data }: any = await queryFulfilled;
          const mappedClient: Client = {
            id: data.id || Math.floor(Math.random() * 10000),
            fullName: `${data.firstName || ''} ${data.lastName || ''}`.trim(),
            email: data.email || '',
            avatar: data.image || `https://dummyjson.com/icon/${data.firstName || 'user'}/128`,
            phone: data.phone || '',
            company: data.company?.name || '',
            companyAdress: data.company?.address?.city || '',
            age: data.age || 30,
          };
          
          dispatch(
            api.util.updateQueryData('getClients', undefined, (draft) => {
              draft.users.unshift(mappedClient);
            })
          );
        } catch {}
      },
    }),
    updateClient: builder.mutation<Client, Partial<Client> & { id: string | number }>({
      query: ({ id, ...patch }) => ({
        url: `/users/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      async onQueryStarted(patchPayload, { dispatch, queryFulfilled }) {
        const { id, ...patch }: any = patchPayload;
        
        const mappedClient: Partial<Client> = {
          fullName: `${patch.firstName || ''} ${patch.lastName || ''}`.trim(),
          email: patch.email,
          phone: patch.phone,
          company: patch.company?.name,
          companyAdress: patch.company?.address?.city,
          age: patch.age,
        };

        // Optimistically update the list
        dispatch(
          api.util.updateQueryData('getClients', undefined, (draft) => {
            const index = draft.users.findIndex((u) => u.id == id);
            if (index !== -1) {
              draft.users[index] = { ...draft.users[index], ...mappedClient };
            }
          })
        );

        // Optimistically update the details view
        dispatch(
          api.util.updateQueryData('getClientById', id as string | number, (draft) => {
            Object.assign(draft, mappedClient);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          // If the network request fails (e.g. 404 for mocked users), 
          // we do NOTHING. We keep the optimistic local update so the UI still works.
        }
      },
    }),
  }),
});

export const {
  useGetClientsQuery,
  useGetClientByIdQuery,
  useDeleteClientMutation,
  useUpdateClientMutation,
  useAddClientMutation,
} = api;
