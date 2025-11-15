import { create } from 'zustand';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface BookingState {
  selectedDoctor: any | null;
  selectedLab: any | null;
  selectedDate: Date | null;
  selectedSlot: string | null;
  selectedTests: string[];
  bookingAmount: number;
  setSelectedDoctor: (doctor: any) => void;
  setSelectedLab: (lab: any) => void;
  setSelectedDate: (date: Date) => void;
  setSelectedSlot: (slot: string) => void;
  setSelectedTests: (tests: string[]) => void;
  setBookingAmount: (amount: number) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedDoctor: null,
  selectedLab: null,
  selectedDate: null,
  selectedSlot: null,
  selectedTests: [],
  bookingAmount: 0,
  setSelectedDoctor: (doctor) => set({ selectedDoctor: doctor }),
  setSelectedLab: (lab) => set({ selectedLab: lab }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  setSelectedTests: (tests) => set({ selectedTests: tests }),
  setBookingAmount: (amount) => set({ bookingAmount: amount }),
  resetBooking: () =>
    set({
      selectedDoctor: null,
      selectedLab: null,
      selectedDate: null,
      selectedSlot: null,
      selectedTests: [],
      bookingAmount: 0,
    }),
}));
