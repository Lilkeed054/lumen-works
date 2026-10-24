import {
    Code, Cloud, Workflow, Megaphone, ShieldCheck, Target, MonitorSmartphone,
    MessagesSquare, LifeBuoy, Layers, Timer, Briefcase, Cpu, Lock, Headphones,
    Handshake, MousePointerClick, Image, ShoppingCart, RefreshCw, Smartphone,
    Gauge, Search, Mail, Wrench, Boxes, CreditCard, CalendarCheck, Users,
    GraduationCap, BarChart3, ShoppingBag, Plug, GitBranch, Server, Globe,
    MoveRight, DatabaseBackup, Compass, Settings, Palette, PenLine, CalendarDays,
    Send, FileCheck, Check, ChevronDown, ArrowRight, Menu, X, AlertCircle,
    CheckCircle2, Info, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter,
    MessageCircle,
  } from 'lucide-react'
  
  const icons = {
    Code, Cloud, Workflow, Megaphone, ShieldCheck, Target, MonitorSmartphone,
    MessagesSquare, LifeBuoy, Layers, Timer, Briefcase, Cpu, Lock, Headphones,
    Handshake, MousePointerClick, Image, ShoppingCart, RefreshCw, Smartphone,
    Gauge, Search, Mail, Wrench, Boxes, CreditCard, CalendarCheck, Users,
    GraduationCap, BarChart3, ShoppingBag, Plug, GitBranch, Server, Globe,
    MoveRight, DatabaseBackup, Compass, Settings, Palette, PenLine, CalendarDays,
    Send, FileCheck, Check, ChevronDown, ArrowRight, Menu, X, AlertCircle,
    CheckCircle2, Info, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter,
    MessageCircle,
  }
  
  export default function Icon({ name, size = 20, strokeWidth = 1.9, ...rest }) {
    const Component = icons[name] || Code
    return <Component size={size} strokeWidth={strokeWidth} {...rest} />
  }