'use client';

import {
  BookText,
  Bot,
  BotMessageSquare,
  Gamepad2,
  Home,
  MessageSquare,
  School,
  Share2,
  Users,
  Video,
  User,
  Clock,
  Award
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/chatbot', label: 'AI Assistant', icon: Bot },
  { href: '/wisdom-nudges', label: 'Wisdom Nudges', icon: BotMessageSquare },
  { href: '/articles', label: 'Articles', icon: BookText },
  { href: '/messaging', label: 'Messages', icon: MessageSquare },
  { href: '/schedule', label: 'Schedule', icon: Users },
  { href: '/tutorials', label: 'Tutorials', icon: School },
  { href: '/projects', label: 'Projects', icon: Share2 },
  { href: '/recorded-videos', label: 'Recorded Videos', icon: Video },
  { href: '/games', label: 'Games Corner', icon: Gamepad2 },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} legacyBehavior passHref>
            <SidebarMenuButton
              isActive={pathname.startsWith(link.href) && (link.href !== '/' || pathname === '/')}
              tooltip={link.label}
            >
              <link.icon />
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
