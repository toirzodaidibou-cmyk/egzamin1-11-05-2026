'use client';

import { useParams, useRouter } from 'next/navigation';
import { 
  useGetClientByIdQuery 
} from '@/src/services/api';
import { Skeleton } from '@/src/components/ui/skeleton';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  Calendar,
  Briefcase,
  CheckCircle2,
  Clock
} from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import ClientModal from '@/src/components/ClientModal';
import { useUpdateClientMutation } from '@/src/services/api';
import { useTranslations } from 'next-intl';

export default function ClientDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: client, isLoading, isError, refetch } = useGetClientByIdQuery(id as string);
  const [updateClient] = useUpdateClientMutation();
  const [activeTab, setActiveTab] = useState<'info' | 'todos' | 'posts'>('info');
  const [todos, setTodos] = useState<any[]>([]);
  const [todosLoading, setTodosLoading] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const t = useTranslations('ClientDetails');

  // Fetch extra data
  useEffect(() => {
    if (activeTab === 'todos' && id) {
      setTodosLoading(true);
      fetch(`https://dummyjson.com/users/${id}/todos`)
        .then(res => res.json())
        .then(data => {
          setTodos(data.todos);
          setTodosLoading(false);
        });
    }
  }, [activeTab, id]);

  const handleEditClient = async (formData: any) => {
    try {
      const [firstName, ...lastNameParts] = formData.fullName.split(' ');
      const payload = {
        id: id as string,
        firstName,
        lastName: lastNameParts.join(' '),
        email: formData.email,
        phone: formData.phone,
        company: { name: formData.company, address: { city: formData.companyAdress } },
        age: formData.age,
      };
      await updateClient(payload).unwrap();
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update client:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-48 w-full bg-gray-200 dark:bg-gray-800 rounded-3xl" />
        <div className="flex gap-8">
          <div className="w-1/3 space-y-4">
            <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-3xl" />
          </div>
          <div className="w-2/3 space-y-4">
            <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !client) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold text-foreground">Client not found</h2>
        <button 
          onClick={() => router.back()}
          className="mt-4 text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center justify-center gap-2"
        >
          <ArrowLeft size={16} /> Back to list
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <ClientModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        client={client}
        onSubmit={handleEditClient}
      />

      <button 
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-foreground transition-colors"
      >
        <ArrowLeft size={16} />
        {t('backToList')}
      </button>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-background rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 dark:bg-blue-900/10 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 opacity-50" />
        
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative h-32 w-32 rounded-3xl overflow-hidden border-4 border-background shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
            <Image
              src={client.avatar}
              alt={client.fullName}
              fill
              className="object-cover bg-gray-100 dark:bg-gray-800"
            />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-foreground">{client.fullName}</h1>
            <p className="text-blue-600 dark:text-blue-400 font-medium">{client.company}</p>
            <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full border border-gray-100 dark:border-gray-700">
                <Calendar size={12} />
                {t('age')}: {client.age}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full border border-gray-100 dark:border-gray-700">
                <MapPin size={12} />
                {client.companyAdress}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              {t('editDetails')}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="bg-background p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-foreground">Contact Details</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Email Address</p>
                  <p className="text-sm font-semibold text-foreground">{client.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Phone Number</p>
                  <p className="text-sm font-semibold text-foreground">{client.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-foreground">Company Info</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Organization</p>
                  <p className="text-sm font-semibold text-foreground">{client.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <Briefcase size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Position</p>
                  <p className="text-sm font-semibold text-foreground">Senior Partner</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Content Tabs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-background rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="flex border-b dark:border-gray-800">
              {(['info', 'todos', 'posts'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 text-sm font-bold capitalize transition-all border-b-2 ${
                    activeTab === tab 
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/30 dark:bg-blue-900/10' 
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-foreground hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-8">
              {activeTab === 'info' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-foreground">Professional Summary</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Experienced professional at <span className="font-bold text-foreground">{client.company}</span>. 
                    Based in <span className="font-bold text-foreground">{client.companyAdress}</span>, they have been a key 
                    partner in various high-impact projects. Known for excellent communication and strategic thinking.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider mb-1">Status</p>
                      <span className="text-sm font-bold text-green-600 dark:text-green-400">Active</span>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider mb-1">Lifetime Value</p>
                      <span className="text-sm font-bold text-foreground">$12,450.00</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'todos' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-foreground">Task Overview</h3>
                  {todosLoading ? (
                    <div className="space-y-3">
                      {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-2xl dark:bg-gray-800" />)}
                    </div>
                  ) : todos.length > 0 ? (
                    <div className="space-y-3">
                      {todos.map((todo) => (
                        <div key={todo.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800 group hover:border-blue-200 dark:hover:border-blue-800 transition-all">
                          {todo.completed ? (
                            <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center">
                              <CheckCircle2 size={18} />
                            </div>
                          ) : (
                            <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                              <Clock size={18} />
                            </div>
                          )}
                          <span className={`text-sm font-medium ${todo.completed ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-foreground'}`}>
                            {todo.todo}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400">No tasks found for this client.</p>
                  )}
                </div>
              )}

              {activeTab === 'posts' && (
                <div className="text-center py-10 animate-in fade-in duration-300">
                  <div className="h-16 w-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 dark:text-gray-500">
                    <Briefcase size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">No Posts Yet</h3>
                  <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">This client hasn&apos;t shared any professional updates or posts in the feed yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
