import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '../services/analytics.service';
import type { Call, SummaryData } from "../types"

/* Хук barcha qo'ng'iroqlar ro'yxatini olish uchun. * Ma'lumotlarni avtomatik ravishda keshlaydi va ularni fonda yangilaydi.*/
export const useCalls = () => {
  return useQuery<Call[], Error>({
    queryKey: ['calls'], // Уникальный ключ для кэша
    queryFn: analyticsService.getCalls,
    staleTime: 1000 * 60 * 5, // Ma'lumotlar 5 daqiqa davomida yangi hisoblanadi.
  });
};

/* Хук umumiy statistikani olish uchun. */
export const useSummary = () => {
  return useQuery<SummaryData, Error>({
    queryKey: ['summary'],
    queryFn: analyticsService.getSummary,
    staleTime: 1000 * 60 * 10, // Ma'lumotlar 10 daqiqa davomida yangi deb hisoblanadi.
  });
};