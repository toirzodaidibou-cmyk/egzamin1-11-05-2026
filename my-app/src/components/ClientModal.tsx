'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2 } from 'lucide-react';
import { Client } from '../types';
import { useTranslations } from 'next-intl';

const clientSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Phone is required'),
  company: z.string().min(2, 'Company is required'),
  companyAdress: z.string().min(2, 'Location is required'),
  age: z.coerce.number().min(18, 'Must be at least 18').max(100, 'Invalid age'),
});

type ClientFormValues = z.infer<typeof clientSchema>;

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  client?: Client | null; // If passed, it's an EDIT modal. If null, it's ADD.
  onSubmit: (data: ClientFormValues) => Promise<void>;
}

export default function ClientModal({ isOpen, onClose, client, onSubmit }: ClientModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations('ClientModal');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      companyAdress: '',
      age: 30,
    },
  });

  // Populate form when editing
  useEffect(() => {
    if (client && isOpen) {
      reset({
        fullName: client.fullName,
        email: client.email,
        phone: client.phone,
        company: client.company,
        companyAdress: client.companyAdress,
        age: client.age,
      });
    } else if (!client && isOpen) {
      reset({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        companyAdress: '',
        age: 30,
      });
    }
  }, [client, isOpen, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = async (data: ClientFormValues) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-background w-full max-w-lg rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b dark:border-gray-800">
          <h2 className="text-xl font-bold text-foreground">
            {client ? t('editTitle') : t('addTitle')}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('fullName')}</label>
            <input
              {...register('fullName')}
              className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder={t('fullNamePlaceholder')}
            />
            {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('email')}</label>
              <input
                {...register('email')}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder={t('emailPlaceholder')}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('phone')}</label>
              <input
                {...register('phone')}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder={t('phonePlaceholder')}
              />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('company')}</label>
              <input
                {...register('company')}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder={t('companyPlaceholder')}
              />
              {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('location')}</label>
              <input
                {...register('companyAdress')}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder={t('locationPlaceholder')}
              />
              {errors.companyAdress && <p className="text-xs text-red-500 mt-1">{errors.companyAdress.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('age')}</label>
            <input
              {...register('age')}
              type="number"
              className="w-full h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent text-foreground focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
            {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age.message}</p>}
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t dark:border-gray-800 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : null}
              {client ? t('saveChanges') : t('createClient')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
