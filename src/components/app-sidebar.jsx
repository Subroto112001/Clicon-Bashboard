"use client";

import * as React from "react";
import {
  AudioWaveform,
  Blend,
  BookOpen,
  Bot,
  ChartBarStacked,
  Command,
  Frame,
  GalleryVerticalEnd,
  Handbag,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "Clicon",
    email: "clicon@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Clicon",
      logo: GalleryVerticalEnd,
      plan: "E-commerce",
    },
    {
      name: "Clicon Sales",
      logo: AudioWaveform,
      plan: "Sales",
    },
    {
      name: "Clicon Marketing",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Banner",
      url: "#",
      icon: ChartBarStacked,
      isActive: true,
      items: [
        {
          title: "Create Banner",
          url: "/create-banner",
          icon: Blend,
        },
        {
          title: "All Banners",
          url: "/all-banners",
          icon: Blend,
        },
      ],
    },
    {
      title: "Category",
      url: "#",
      icon: ChartBarStacked,
      isActive: true,
      items: [
        {
          title: "Create Category",
          url: "/create-category",
          icon: Blend,
        },
        {
          title: "All Categories",
          url: "/all-categories",
          icon: Blend,
        },
      ],
    },
    {
      title: "Sub-Category",
      url: "#",
      icon: Bot,
      isActive: true,
      items: [
        {
          title: "Create Sub-Category",
          url: "/create-subcategories",
        },
        {
          title: "All Sub-Categories",
          url: "/all-subcategories",
        },
      ],
    },
    {
      title: "Brands",
      url: "#",
      icon: BookOpen,
      isActive: true,
      items: [
        {
          title: "Create Brands",
          url: "/create-brands",
        },
        {
          title: "All Brands",
          url: "/all-brands",
        },
      ],
    },
    {
      title: "Products",
      url: "#",
      icon: BookOpen,
      isActive: true,
      items: [
        {
          title: "Create A Product",
          url: "/create-products",
        },
        {
          title: "Create Multiple Products",
          url: "/create-multiple-products",
        },
        {
          title: "All Products",
          url: "/all-products",
        },
       
      ],
    },
    {
      title: "Variants",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Create A Variant",
          url: "/create-variant",
        },
        {
          title: "All Variants",
          url: "/all-variants",
        },
       
      
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
