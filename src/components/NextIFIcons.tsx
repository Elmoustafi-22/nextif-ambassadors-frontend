import { forwardRef } from "react";
import * as Lucide from "lucide-react";
import type { LucideIcon, LucideProps } from "lucide-react";
import { nextifGlyphs } from "./NextIFGlyphs";

// Shared NextIF styling keeps familiar action shapes legible across both portals.
function nextifIcon(Icon: LucideIcon, name: string) {
  const BrandedIcon = forwardRef<SVGSVGElement, LucideProps>(({ className, strokeWidth = 1.8, size = 24, color = "currentColor", ...props }, ref) => {
    const paths = nextifGlyphs[name];
    const classes = ["nextif-icon", className].filter(Boolean).join(" ");
    if (!paths) return <Icon ref={ref} size={size} color={color} strokeWidth={strokeWidth} className={classes} {...props} />;
    return <svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={classes} {...props}>
      {paths.map((path, index) => <path key={index} d={path} />)}
    </svg>;
  });
  BrandedIcon.displayName = `NextIF${name}`;
  return BrandedIcon;
}

export const AlertCircle = nextifIcon(Lucide.AlertCircle, "AlertCircle");
export const AlertTriangle = nextifIcon(Lucide.AlertTriangle, "AlertTriangle");
export const ArrowLeft = nextifIcon(Lucide.ArrowLeft, "ArrowLeft");
export const ArrowRight = nextifIcon(Lucide.ArrowRight, "ArrowRight");
export const Award = nextifIcon(Lucide.Award, "Award");
export const BarChart3 = nextifIcon(Lucide.BarChart3, "BarChart3");
export const Bell = nextifIcon(Lucide.Bell, "Bell");
export const Briefcase = nextifIcon(Lucide.Briefcase, "Briefcase");
export const Building2 = nextifIcon(Lucide.Building2, "Building2");
export const Calendar = nextifIcon(Lucide.Calendar, "Calendar");
export const Camera = nextifIcon(Lucide.Camera, "Camera");
export const CheckCircle2 = nextifIcon(Lucide.CheckCircle2, "CheckCircle2");
export const CheckSquare = nextifIcon(Lucide.CheckSquare, "CheckSquare");
export const ChevronDown = nextifIcon(Lucide.ChevronDown, "ChevronDown");
export const ChevronLeft = nextifIcon(Lucide.ChevronLeft, "ChevronLeft");
export const ChevronRight = nextifIcon(Lucide.ChevronRight, "ChevronRight");
export const Clock = nextifIcon(Lucide.Clock, "Clock");
export const Download = nextifIcon(Lucide.Download, "Download");
export const ExternalLink = nextifIcon(Lucide.ExternalLink, "ExternalLink");
export const Eye = nextifIcon(Lucide.Eye, "Eye");
export const EyeOff = nextifIcon(Lucide.EyeOff, "EyeOff");
export const Facebook = nextifIcon(Lucide.Facebook, "Facebook");
export const FileDown = nextifIcon(Lucide.FileDown, "FileDown");
export const FileText = nextifIcon(Lucide.FileText, "FileText");
export const Filter = nextifIcon(Lucide.Filter, "Filter");
export const History = nextifIcon(Lucide.History, "History");
export const Info = nextifIcon(Lucide.Info, "Info");
export const Instagram = nextifIcon(Lucide.Instagram, "Instagram");
export const Key = nextifIcon(Lucide.Key, "Key");
export const LayoutDashboard = nextifIcon(Lucide.LayoutDashboard, "LayoutDashboard");
export const LayoutGrid = nextifIcon(Lucide.LayoutGrid, "LayoutGrid");
export const Link = nextifIcon(Lucide.Link, "Link");
export const Linkedin = nextifIcon(Lucide.Linkedin, "Linkedin");
export const List = nextifIcon(Lucide.List, "List");
export const ListChecks = nextifIcon(Lucide.ListChecks, "ListChecks");
export const Loader2 = nextifIcon(Lucide.Loader2, "Loader2");
export const Lock = nextifIcon(Lucide.Lock, "Lock");
export const LogOut = nextifIcon(Lucide.LogOut, "LogOut");
export const Mail = nextifIcon(Lucide.Mail, "Mail");
export const MapPin = nextifIcon(Lucide.MapPin, "MapPin");
export const Megaphone = nextifIcon(Lucide.Megaphone, "Megaphone");
export const Menu = nextifIcon(Lucide.Menu, "Menu");
export const MessageSquare = nextifIcon(Lucide.MessageSquare, "MessageSquare");
export const Paperclip = nextifIcon(Lucide.Paperclip, "Paperclip");
export const Phone = nextifIcon(Lucide.Phone, "Phone");
export const PlayCircle = nextifIcon(Lucide.PlayCircle, "PlayCircle");
export const Plus = nextifIcon(Lucide.Plus, "Plus");
export const PlusCircle = nextifIcon(Lucide.PlusCircle, "PlusCircle");
export const RefreshCcw = nextifIcon(Lucide.RefreshCcw, "RefreshCcw");
export const Save = nextifIcon(Lucide.Save, "Save");
export const Search = nextifIcon(Lucide.Search, "Search");
export const Send = nextifIcon(Lucide.Send, "Send");
export const Shield = nextifIcon(Lucide.Shield, "Shield");
export const ShieldAlert = nextifIcon(Lucide.ShieldAlert, "ShieldAlert");
export const ShieldCheck = nextifIcon(Lucide.ShieldCheck, "ShieldCheck");
export const Target = nextifIcon(Lucide.Target, "Target");
export const Trash2 = nextifIcon(Lucide.Trash2, "Trash2");
export const TrendingUp = nextifIcon(Lucide.TrendingUp, "TrendingUp");
export const Twitter = nextifIcon(Lucide.Twitter, "Twitter");
export const Upload = nextifIcon(Lucide.Upload, "Upload");
export const User = nextifIcon(Lucide.User, "User");
export const UserPlus = nextifIcon(Lucide.UserPlus, "UserPlus");
export const UserPlus2 = nextifIcon(Lucide.UserPlus2, "UserPlus2");
export const Users = nextifIcon(Lucide.Users, "Users");
export const Video = nextifIcon(Lucide.Video, "Video");
export const X = nextifIcon(Lucide.X, "X");
export const XCircle = nextifIcon(Lucide.XCircle, "XCircle");
export const XSquare = nextifIcon(Lucide.XSquare, "XSquare");
export const Zap = nextifIcon(Lucide.Zap, "Zap");
