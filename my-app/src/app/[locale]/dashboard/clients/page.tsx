'use client';

import { useState } from 'react';
import { 
  useGetClientsQuery, 
  useDeleteClientMutation,
  useAddClientMutation
} from '@/src/services/api';
import { Skeleton } from '@/src/components/ui/skeleton';
import { 
  Search, 
  UserPlus, 
  MoreVertical, 
  Mail, 
  Phone, 
  Building2, 
  Trash2, 
  ExternalLink 
} from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/src/i18n/navigation';
import ClientModal from '@/src/components/ClientModal';
import { useTranslations } from 'next-intl';

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useGetClientsQuery();
  const [deleteClient] = useDeleteClientMutation();
  const [addClient] = useAddClientMutation();
  const t = useTranslations('Clients');

  const filteredClients = data?.users.filter(client => 
    client.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string | number) => {
    if (confirm(t('confirmDelete'))) {
      await deleteClient(id);
    }
  };

  const handleAddClient = async (formData: any) => {
    try {
      // Split fullName into firstName and lastName for DummyJSON
      const [firstName, ...lastNameParts] = formData.fullName.split(' ');
      const payload = {
        firstName,
        lastName: lastNameParts.join(' '),
        email: formData.email,
        phone: formData.phone,
        company: { name: formData.company, address: { city: formData.companyAdress } },
        age: formData.age,
      };
      await addClient(payload).unwrap();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to add client:', error);
    }
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <div className="p-4 bg-red-50 dark:bg-red-950/30 rounded-full text-red-500">
          <Trash2 size={32} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Failed to load clients</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-xs">
          There was an error fetching the client data. Please try again.
        </p>
        <button 
          onClick={() => refetch()}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ClientModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddClient}
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('title')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('subtitle')}</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
        >
          <UserPlus size={18} />
          {t('addClient')}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-background shadow-sm transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-foreground"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-background p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-14 w-14 rounded-full dark:bg-gray-800" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 dark:bg-gray-800" />
                  <Skeleton className="h-3 w-24 dark:bg-gray-800" />
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <Skeleton className="h-3 w-full dark:bg-gray-800" />
                <Skeleton className="h-3 w-full dark:bg-gray-800" />
                <Skeleton className="h-3 w-2/3 dark:bg-gray-800" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredClients?.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[40vh] space-y-4 text-center">
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-full text-gray-400">
            <Search size={32} />
          </div>
          <h2 className="text-xl font-bold text-foreground">No clients found</h2>
          <p className="text-gray-500 dark:text-gray-400">
            Try adjusting your search terms to find what you&apos;re looking for.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients?.map((client) => (
            <div 
              key={client.id} 
              className="group bg-background p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 rounded-2xl overflow-hidden bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
                    <Image
                      src={client.avatar}
                      alt={client.fullName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {client.fullName}
                    </h3>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">
                      ID: #{client.id}
                    </span>
                  </div>
                </div>
                <button className="p-1.5 text-gray-400 hover:text-foreground rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <Mail size={14} className="text-gray-400" />
                  <span className="truncate">{client.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <Phone size={14} className="text-gray-400" />
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <Building2 size={14} className="text-gray-400" />
                  <span className="truncate">{client.company}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t dark:border-gray-800 flex items-center justify-between">
                <Link 
                  href={`/dashboard/clients/${client.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  View Profile
                  <ExternalLink size={14} />
                </Link>
                <button 
                  onClick={() => handleDelete(client.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
