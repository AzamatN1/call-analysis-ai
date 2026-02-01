import type { Call, SummaryData } from "../types"
import summaryData from '../mocks/summary.json';
import callsData from '../mocks/calls.json';

// Tarmoqning kechikishini simulyatsiya qilish (800мс)
const NETWORK_DELAY = 800;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const analyticsService = {
  /* Xulosa statistikasini olish*/
  getSummary: async (): Promise<SummaryData> => {
    await delay(NETWORK_DELAY);
    // Bu yerda siz sinov uchun tasodifiy xato mantiqini qo'shishingiz mumkin ErrorBoundary
    return summaryData as SummaryData;
  },

  /* Barcha qo'ng'iroqlar ro'yxatini olish */
  getCalls: async (): Promise<Call[]> => {
    await delay(NETWORK_DELAY + 200); // Чуть дольше для реалистичности
    // Sana boʻyicha sukut boʻyicha saralash (avval eng yangisi)
    const sortedCalls = [...(callsData as Call[])].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return sortedCalls;
  },

  /* ID bo'yicha qo'ng'iroq ma'lumotlarini qabul qilishni simulyatsiya qilish */
  getCallById: async (id: string): Promise<Call | undefined> => {
    await delay(500);
    return (callsData as Call[]).find((call) => call.id === id);
  }
};