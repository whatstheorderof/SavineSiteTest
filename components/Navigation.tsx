"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, ChevronDown } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-32 items-center justify-between px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/savine-logo.png"
            alt="Savine Agency Logo"
            width={128}
            height={128}
            className="h-[128px] w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1">
                Services
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <Link href="/services/brand-strategy">
                <DropdownMenuItem>Brand Strategy & Visual Identity</DropdownMenuItem>
              </Link>
              <Link href="/services/content-production">
                <DropdownMenuItem>Content Direction & Production</DropdownMenuItem>
              </Link>
              <Link href="/services/digital-presence">
                <DropdownMenuItem>Digital Presence & Website Design</DropdownMenuItem>
              </Link>
              <Link href="/services/social-media">
                <DropdownMenuItem>Social Media Management & Strategy</DropdownMenuItem>
              </Link>
              <Link href="/services/digital-advertising">
                <DropdownMenuItem>Digital Advertising & Performance Marketing</DropdownMenuItem>
              </Link>
              <Link href="/services/influencer">
                <DropdownMenuItem>Influencer & Ambassador Programs</DropdownMenuItem>
              </Link>
              <Link href="/services/pr">
                <DropdownMenuItem>PR and Events</DropdownMenuItem>
              </Link>
              <Link href="/services/fine-art">
                <DropdownMenuItem>Fine Art Division</DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Link href="/packages">
            <Button variant="ghost">Packages</Button>
          </Link>
          
          <Link href="/portfolio">
            <Button variant="ghost">Our Work</Button>
          </Link>
          
          <Link href="/case-studies">
            <Button variant="ghost">Case Studies</Button>
          </Link>
          
          <Link href="/about">
            <Button variant="ghost">About Us</Button>
          </Link>
          
          <Link href="/contact">
            <Button variant="default">Contact Us</Button>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <Link href="/packages">
                <DropdownMenuItem>Packages</DropdownMenuItem>
              </Link>
              <Link href="/portfolio">
                <DropdownMenuItem>Our Work</DropdownMenuItem>
              </Link>
              <Link href="/case-studies">
                <DropdownMenuItem>Case Studies</DropdownMenuItem>
              </Link>
              <Link href="/about">
                <DropdownMenuItem>About Us</DropdownMenuItem>
              </Link>
              <Link href="/contact">
                <DropdownMenuItem>Contact Us</DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
