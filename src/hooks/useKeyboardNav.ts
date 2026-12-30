'use client';

import { useEffect } from 'react';
import type { RoomId } from '@/types/portfolio';
import { ROOM_ORDER } from '@/data/rooms';

interface UseKeyboardNavOptions {
  activeRoom: RoomId;
  isDrawerOpen: boolean;
  isModalOpen?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onCloseDrawer: () => void;
  onFocusSearch?: () => void;
}

const NUMBER_TO_ROOM: Record<string, RoomId> = {
  '0': 'overview',
  '1': 'foyer',
  '2': 'study',
  '3': 'experience',
  '4': 'studio',
  '5': 'lab',
  '6': 'terrace',
  '7': 'constellation',
};

export function useKeyboardNav({
  activeRoom,
  isDrawerOpen,
  isModalOpen = false,
  onSelectRoom,
  onCloseDrawer,
  onFocusSearch,
}: UseKeyboardNavOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (event.key === 'Escape') {
        if (isModalOpen) return;
        if (isTyping && target) {
          target.blur();
          return;
        }
        if (isDrawerOpen) {
          onCloseDrawer();
          return;
        }
        if (activeRoom !== 'overview') {
          onSelectRoom('overview');
        }
        return;
      }

      if (isTyping || isModalOpen) return;

      if ((event.key === '/' || (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey))) && onFocusSearch) {
        event.preventDefault();
        onFocusSearch();
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (NUMBER_TO_ROOM[event.key]) {
        event.preventDefault();
        onSelectRoom(NUMBER_TO_ROOM[event.key]);
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const currentIndex = ROOM_ORDER.indexOf(activeRoom);
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (currentIndex + delta + ROOM_ORDER.length) % ROOM_ORDER.length;
        onSelectRoom(ROOM_ORDER[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRoom, isDrawerOpen, isModalOpen, onSelectRoom, onCloseDrawer, onFocusSearch]);
}
