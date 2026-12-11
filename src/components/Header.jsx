import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, User, LogOut, Bookmark, Bell, LayoutDashboard, Settings, FileText, HelpCircle, Edit, Menu, X, Building2 } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import NotificationDropdown from './NotificationDropdown';
import AccessibilitySettings from './AccessibilitySettings';
import { PORTALS } from '../data/portals';

// --- Live Clock ---
const LiveClock = () => {
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const pad = n => String(n).padStart(2, '0');
    return (
        <span className="whitespace-nowrap hidden lg:inline-block">
            {days[now.getDay()]}, {pad(now.getDate())}/{pad(now.getMonth() + 1)}/{now.getFullYear()}, {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
        </span>
    );
};

// --- User Initials Avatar ---
const getInitials = (name) => {
    if (!name) return 'N';
    const parts = name.trim().split(' ');
    return parts[parts.length - 1].charAt(0).toUpperCase();
};

const Header = ({ title = "CỔNG PHÁP LUẬT QUỐC GIA", homeUrl = "/", isSubSite = false, hideDraftNav = false, showMultimedia = false, specialNav = null }) => {
    const { user, logout } = useAuth();
    const displayUser = user;

    const navigate = useNavigate();
    const { pathname } = useLocation();
    const isAIPhapLuatActive = pathname === '/ai-phap-luat' || pathname.startsWith('/ai-phap-luat/');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [mobileNavExpanded, setMobileNavExpanded] = useState({}); // Track expanded groups in mobile menu

    const dropdownRef = useRef(null);
    const notificationRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
            if (notificationRef.current && !notificationRef.current.contains(e.target)) {
                setNotifOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        navigate('/');
    };

    const toggleMobileNavGroup = (key) => {
        setMobileNavExpanded(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <header className="flex flex-col font-sans relative">
            {/* Top Bar - Light Blue */}
            <div className="bg-[var(--bg-header-top)] text-[var(--text-on-blue)] py-2 relative z-[200] transition-colors duration-200">
                {/* Decorative background swirls (simplified) */}
                <div className="absolute top-0 right-0 bottom-0 left-0 pointer-events-none opacity-20">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,0 Q150,100 300,0 T600,0 T900,0 T1200,0 T1500,0 T1800,0 T2100,0 V100 H0 Z" fill="rgba(255,255,255,0.1)" />
                        <path d="M0,50 Q150,-50 300,50 T600,50 T900,50 T1200,50 T1500,50 T1800,50 T2100,50 V100 H0 Z" fill="rgba(255,255,255,0.1)" />
                    </svg>
                </div>

                <div className="w-full max-w-[1350px] mx-auto px-4 relative flex items-center justify-between h-[50px]">
                    {/* Left Logo */}
                    <Link to={displayUser ? "/ca-nhan/trang-chu" : homeUrl} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <img src="/logo.png" alt="Quốc huy Việt Nam" className="w-8 h-8 sm:w-11 sm:h-11 object-contain shrink-0 drop-shadow-md" />
                        <h1 className="text-[11px] sm:text-[14px] md:text-base lg:text-lg font-bold uppercase drop-shadow-sm whitespace-nowrap">
                            {title}
                        </h1>
                    </Link>

                    {/* Right Utilities */}
                    <div className="flex justify-end items-center gap-4 text-xs xl:text-sm font-medium">
                        <button className="hover:text-yellow-300 transition-colors hidden sm:block">
                            <Search size={16} />
                        </button>

                        <AccessibilitySettings />

                        <LiveClock />

                        <div className="hidden xl:flex items-center gap-1.5 whitespace-nowrap">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            <span className="font-semibold hidden lg:inline-block">Mới nhất</span>
                        </div>

                        <div className="hidden xl:flex items-center gap-1 cursor-pointer hover:text-yellow-300 transition-colors whitespace-nowrap">
                            <span>International</span>
                            <ChevronDown size={14} />
                        </div>

                        {/* Notification Bell (Logged In Only) */}
                        {displayUser && (
                            <div className="relative z-[200]" ref={notificationRef}>
                                <button
                                    onClick={() => setNotifOpen(o => !o)}
                                    className={`relative p-2 rounded-full transition-colors flex items-center justify-center ${notifOpen ? 'bg-white/20' : 'hover:bg-white/10'}`}
                                >
                                    <Bell size={18} />
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-primary"></span>
                                </button>

                                {/* Notification Dropdown */}
                                {notifOpen && (
                                    <NotificationDropdown setNotifOpen={setNotifOpen} />
                                )}
                            </div>
                        )}

                        {/* Auth Button / Avatar */}
                        <div className="pl-4 border-l border-white/30 hidden sm:block relative z-[200]" ref={dropdownRef}>
                            {displayUser ? (
                                // Logged in: Avatar button
                                <div className="relative">
                                    <button
                                        onClick={() => setDropdownOpen(o => !o)}
                                        className="flex items-center justify-center w-9 h-9 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-[16px] border-2 border-white/50 transition-colors shadow"
                                        title={displayUser.name}
                                    >
                                        {getInitials(displayUser.name)}
                                    </button>

                                    {/* Dropdown */}
                                    {dropdownOpen && (
                                        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 z-[100] overflow-hidden animate-fadeIn">
                                            {/* User info */}
                                            <div className="px-4 py-4 border-b border-gray-100">
                                                <p className="font-bold text-gray-800 text-[15px] truncate">{displayUser.name}</p>
                                                <p className="text-gray-500 text-[12px] mt-0.5">Xin chào {displayUser.name}</p>
                                            </div>
                                            {/* Dashboard Links */}
                                            <div className="py-2">
                                                <Link
                                                    to="/ca-nhan/ho-so"
                                                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-[14px] font-medium"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <LayoutDashboard size={16} /> Khu vực cá nhân
                                                </Link>
                                                {/* <Link
                                                    to="/can-bo/trang-chu"
                                                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-[14px] font-medium"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <Building2 size={16} /> Khu vực cán bộ
                                                </Link> */}
                                                <Link
                                                    to="/ca-nhan/bo-suu-tap"
                                                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-[14px] font-medium"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <Bookmark size={16} /> Bộ sưu tập
                                                </Link>
                                                <Link
                                                    to="/ca-nhan/thong-bao"
                                                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-[14px] font-medium"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <Bell size={16} /> Thông báo
                                                </Link>
                                            </div>

                                            {/* Logout */}
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-4 py-3 border-t border-gray-100 text-red-600 hover:bg-red-100 transition-colors text-[14px] font-medium"
                                            >
                                                <LogOut size={16} />
                                                Đăng xuất
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                // Not logged in: Login button
                                <Link
                                    to="/dang-nhap"
                                    className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors bg-white/10 px-3 py-1.5 rounded-full"
                                >
                                    <User size={14} />
                                    <span>Đăng nhập</span>
                                </Link>
                            )}
                        </div>

                        {/* Hamburger menu for mobile */}
                        <button
                            className="xl:hidden p-1.5 text-white hover:bg-white/10 rounded-lg transition-colors ml-2"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - Dark Blue Navigation (Desktop) */}
            <div className="hidden xl:block bg-[var(--bg-header-bottom)] text-[var(--text-on-blue)] transition-colors duration-200 relative z-[100]">
                <div className="w-full max-w-[1350px] mx-auto px-4">
                    <nav className={`w-full flex items-center ${isSubSite ? 'justify-start' : 'justify-between'} h-[46px] ${showMultimedia && !specialNav ? 'text-[12px] 2xl:text-[13px]' : specialNav ? 'text-[13px] 2xl:text-[13.5px]' : 'text-[12.5px] xl:text-[13px]'} font-medium relative z-50 tracking-tight`}>
                        {isSubSite ? (
                            <ul className={`flex items-center h-full ${specialNav ? 'justify-start gap-0 [&>li>a]:!px-2.5 [&>li>span]:!px-2.5 2xl:[&>li>a]:!px-3 2xl:[&>li>span]:!px-3' : showMultimedia ? 'justify-start gap-0 2xl:gap-1.5 [&>li>a]:!px-[7px] 2xl:[&>li>a]:!px-3' : 'justify-start gap-0.5 sm:gap-1 xl:gap-1.5'}`}>
                                <li className="h-full border-r border-white/10 flex items-center pr-1 mr-0.5">
                                    <button
                                        onClick={() => setIsSidebarOpen(true)}
                                        className="h-full flex items-center px-2 xl:px-2.5 hover:bg-white/10 transition-colors text-cyan-400 font-bold"
                                        title="Mở menu"
                                    >
                                        <Menu size={18} />
                                    </button>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to="/" 
                                        className="h-full flex items-center px-2.5 xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent text-amber-300 hover:text-white font-bold whitespace-nowrap"
                                    >
                                        Cổng Pháp luật quốc gia
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={homeUrl} 
                                        className="h-full flex items-center px-2.5 xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Trang chủ
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/gioi-thieu`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Giới thiệu
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link
                                        to={`${homeUrl}/tin-tuc`}
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Tin tức
                                    </Link>
                                </li>
                                {showMultimedia && (
                                    <>
                                        {/* Multimedia: dropdown giống Cổng Pháp luật quốc gia */}
                                        <li className="h-full flex items-center relative group">
                                            <Link
                                                to={`${homeUrl}/video`}
                                                className="h-full flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                            >
                                                Multimedia
                                                <ChevronDown size={13} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                            </Link>
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110]">
                                                <div className="bg-[#0a1e3f] shadow-2xl rounded-lg py-1.5 border border-cyan-500/30 overflow-hidden">
                                                    {[
                                                        { path: 'video', label: 'Video', dot: 'bg-cyan-400' },
                                                        { path: 'anh', label: 'Ảnh', dot: 'bg-blue-400' },
                                                        { path: 'infographic', label: 'Infographic', dot: 'bg-green-400' }
                                                    ].map((m) => (
                                                        <Link
                                                            key={m.path}
                                                            to={`${homeUrl}/${m.path}`}
                                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                                        >
                                                            <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`}></span>
                                                            {m.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </li>
                                    </>
                                )}
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/van-ban`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Văn bản pháp luật
                                    </Link>
                                </li>
                                {!hideDraftNav && (
                                    <li className="h-full flex items-center">
                                        <Link 
                                            to={`${homeUrl}/du-thao`} 
                                            className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                        >
                                            Lấy ý kiến dự thảo
                                        </Link>
                                    </li>
                                )}
                                {specialNav ? specialNav.map((item) => (
                                    <li key={item.path || item.label} className={`h-full flex items-center ${item.children ? 'relative group' : ''}`}>
                                        {item.path ? (
                                            <Link
                                                to={`${homeUrl}/${item.path}`}
                                                className={`h-full flex items-center ${item.children ? 'gap-1' : ''} px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap`}
                                            >
                                                {item.label}
                                                {item.children && <ChevronDown size={13} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />}
                                            </Link>
                                        ) : (
                                            <span className="h-full flex items-center gap-1 px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap cursor-default">
                                                {item.label}
                                                {item.children && <ChevronDown size={13} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />}
                                            </span>
                                        )}
                                        {item.children && (
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-[300px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110]">
                                                <div className="bg-[#0a1e3f] shadow-2xl rounded-lg py-1.5 border border-cyan-500/30 overflow-hidden">
                                                    {item.children.map((c) => (
                                                        <Link
                                                            key={c.path}
                                                            to={`${homeUrl}/${c.path}`}
                                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                                        >
                                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                                                            {c.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                )) : (
                                <>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/pho-bien-giao-duc`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Phổ biến, giáo dục pháp luật
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/tro-giup-phap-ly`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Trợ giúp pháp lý
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/ho-tro-phap-ly-doanh-nghiep`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Hỗ trợ pháp lý doanh nghiệp
                                    </Link>
                                </li>
                                </>
                                )}
                                <li className="h-full flex items-center">
                                    <Link 
                                        to={`${homeUrl}/hoi-dap`} 
                                        className="h-full flex items-center px-2 xl:px-2.5 2xl:px-3 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap"
                                    >
                                        Hỏi đáp
                                    </Link>
                                </li>
                            </ul>
                        ) : (
                            <ul className="w-full flex items-center justify-between h-full">
                                <li className="h-full border-r border-white/10 flex items-center">
                                    <button
                                        onClick={() => setIsSidebarOpen(true)}
                                        className="h-full flex items-center px-3 xl:px-3.5 hover:bg-white/10 transition-colors gap-2 text-cyan-400 font-bold"
                                    >
                                        <Menu size={18} />
                                    </button>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link to={homeUrl} className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 hover:bg-white/10 transition-colors border-b-2 border-transparent">
                                        Trang chủ
                                    </Link>
                                </li>
                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <a href="#" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 group-hover:bg-[#0a1e3f] group-hover:text-cyan-400 transition-colors">
                                        Tin tức <ChevronDown size={14} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                    </a>
                                    <div className="absolute top-full left-0 mt-0 w-64 bg-[#0a1e3f] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border-t-2 border-cyan-400">
                                        <ul className="py-3 text-[13px] text-gray-200 font-normal space-y-1">
                                            <li>
                                                <Link to="/tin-tuc/noi-bat" className="flex items-center gap-3 px-6 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Tin tức nổi bật
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/tin-tuc/toa-dam-su-kien" className="flex items-center gap-3 px-6 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Tọa đàm - Sự kiện
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/pho-bien-giao-duc" className="flex items-center gap-3 px-6 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Phổ biến, giáo dục pháp luật
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link to="/nghi-quyet-66?tab=ban-chi-dao" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap">
                                        Nghị quyết 66 - Văn kiện
                                    </Link>
                                </li>
                                <li className="h-full flex items-center">
                                    <Link to="/van-ban" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 hover:bg-white/10 transition-colors border-b-2 border-transparent whitespace-nowrap">
                                        Văn bản pháp luật
                                    </Link>
                                </li>
                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <a href="#" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 group-hover:bg-[#0a1e3f] group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                                        Tiêu điểm chính sách <ChevronDown size={14} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                    </a>
                                    <div className="absolute top-full left-0 mt-0 w-[420px] bg-[#0a1e3f] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border-t-2 border-cyan-400">
                                        <ul className="py-2 text-[13px] text-gray-200 font-normal">
                                            <li><a href="#" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors"><span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span>Phân quyền phân cấp</a></li>
                                            <li><a href="#" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors"><span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>Các số tiêu điểm chính sách trên VTV1</a></li>
                                            <li><a href="#" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors"><span className="w-2 h-2 rounded-full bg-green-400 shrink-0"></span>Trung tâm tài chính quốc tế tại Việt Nam</a></li>
                                            <li><a href="#" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors"><span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0"></span>Cắt giảm, đơn giản hóa thủ tục hành chính dựa trên dữ liệu</a></li>
                                        </ul>
                                    </div>
                                </li>

                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <a href="#" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 group-hover:bg-[#0a1e3f] group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                                        Diễn đàn <ChevronDown size={14} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                    </a>
                                    <div className="absolute top-full left-0 mt-0 w-[260px] bg-[#0a1e3f] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border-t-2 border-cyan-400">
                                        <ul className="py-2 text-[13px] text-gray-200 font-normal">
                                            <li>
                                                <Link to="/dien-dan" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span>Diễn đàn
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/dien-dan/thong-ke" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>Thống kê
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/dien-dan/su-kien" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-green-400 shrink-0"></span>Buổi phát trực tuyến
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <a href="/phan-anh-kien-nghi" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 group-hover:bg-[#0a1e3f] group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                                        Phản ánh, kiến nghị <ChevronDown size={14} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                    </a>
                                    <div className="absolute top-full left-0 mt-0 w-[260px] bg-[#0a1e3f] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border-t-2 border-cyan-400">
                                        <ul className="py-2 text-[13px] text-gray-200 font-normal">
                                            <li>
                                                <Link to="/phan-anh-kien-nghi" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span>Phản ánh kiến nghị
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/phan-anh-kien-nghi/huong-dan" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>Hướng dẫn gửi phản ánh
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/phan-anh-kien-nghi/tao-moi" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-green-400 shrink-0"></span>Gửi phản ánh mới
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/phan-anh-kien-nghi?tab=search" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0"></span>Tra cứu phản ánh
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <Link to="/hien-ke" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 hover:bg-white/10 transition-colors whitespace-nowrap">
                                        Hiến kế
                                    </Link>
                                </li>
                                <li className="h-full relative group cursor-pointer border-b-2 border-transparent flex items-center">
                                    <Link to="/cau-hoi-phap-luat" className="h-full flex items-center px-2.5 xl:px-3 2xl:px-4 gap-1 group-hover:bg-[#0a1e3f] group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                                        Hỏi đáp <ChevronDown size={14} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                    </Link>
                                    <div className="absolute top-full right-0 mt-0 w-[260px] bg-[#0a1e3f] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border-t-2 border-cyan-400">
                                        <ul className="py-2 text-[13px] text-gray-200 font-normal">
                                            <li>
                                                <Link to="/cau-hoi-phap-luat" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span>Danh sách câu hỏi
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/cau-hoi-phap-luat/hoi-dap-phap-luat" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>Hỏi đáp pháp luật
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/cau-hoi-phap-luat/chu-de" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></span>Chủ đề nổi bật
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/cau-hoi-phap-luat/chuyen-gia" className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/5 hover:text-cyan-400 transition-colors">
                                                    <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>Chuyên gia tư vấn
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                            </ul>
                        )}
                    </nav>
                </div>
            </div>

            {/* Secondary Sub-Navigation Bar */}
            {!isSubSite && (
                <div className="bg-gradient-to-b from-[#19449c] to-[#1e3a8a] border-t border-[#365dab] border-b border-[#0f245c] text-white relative z-[90] transition-all duration-300">
                    <div className="w-full max-w-[1350px] mx-auto px-4">
                        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8 py-2.5 text-[13px] sm:text-[13.5px] font-medium tracking-tight overflow-x-auto lg:overflow-visible no-scrollbar">
                            <Link
                                to="/du-thao"
                                className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200"
                            >
                                Dự thảo VBQPPL
                            </Link>

                            {/* Multimedia Dropdown (đặt bên trái Trợ giúp pháp lý) */}
                            <div className="relative group py-1">
                                <Link
                                    to="/video"
                                    className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200 flex items-center gap-1"
                                >
                                    Multimedia
                                    <ChevronDown size={13} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                </Link>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110]">
                                    <div className="bg-[#0a1e3f] shadow-2xl rounded-lg py-1.5 border border-cyan-500/30 overflow-hidden">
                                        <Link
                                            to="/video"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                            Video
                                        </Link>
                                        <Link
                                            to="/anh"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                                            Ảnh
                                        </Link>
                                        <Link
                                            to="/infographic"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                                            Infographic
                                        </Link>
                                        <Link
                                            to="/radio"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                                            Radio pháp luật
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/tro-giup-phap-ly"
                                className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200"
                            >
                                Trợ giúp pháp lý
                            </Link>
                            <Link
                                to="/ho-tro-phap-ly-doanh-nghiep"
                                className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200"
                            >
                                Hỗ trợ pháp lý doanh nghiệp
                            </Link>
                            <Link
                                to="/pho-bien-giao-duc"
                                className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200"
                            >
                                Phổ biến, giáo dục Pháp luật
                            </Link>

                            {/* Khảo sát Dropdown (2 mục con như menu dọc) */}
                            <div className="relative group py-1">
                                <Link
                                    to="/chu-de-khao-sat"
                                    className="whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200 flex items-center gap-1"
                                >
                                    Khảo sát
                                    <ChevronDown size={13} className="opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                                </Link>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110]">
                                    <div className="bg-[#0a1e3f] shadow-2xl rounded-lg py-1.5 border border-cyan-500/30 overflow-hidden">
                                        <Link
                                            to="/chu-de-khao-sat"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                            Chủ đề khảo sát
                                        </Link>
                                        <Link
                                            to="/khao-sat"
                                            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-gray-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                                            Danh sách cuộc khảo sát
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/ai-phap-luat"
                                className={`whitespace-nowrap text-white hover:text-yellow-300 hover:bg-white/10 px-3 py-1 rounded-md transition-all duration-200 ${isAIPhapLuatActive ? 'bg-white/20' : ''}`}
                            >
                                AI pháp luật
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile/Desktop Sidebar Navigation */}
            {/* Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-[250] transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Drawer */}
            <div className={`fixed top-0 left-0 bottom-0 w-[300px] sm:w-[350px] bg-[#1a3673] z-[300] transform transition-transform duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Header in sidebar */}
                <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#3b82f6]">
                    <Link to={displayUser ? "/ca-nhan/trang-chu" : homeUrl} onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-2">
                        <img src="/logo.png" alt="Quốc huy" className="w-8 h-8 object-contain" />
                        <span className="text-white font-bold uppercase text-xs sm:text-sm">{title}</span>
                    </Link>
                    <button onClick={() => setIsSidebarOpen(false)} className="text-white/80 hover:text-white p-1">
                        <X size={20} />
                    </button>
                </div>

                <div className="overflow-y-auto flex-grow pb-8 custom-scrollbar">
                    {/* Navigation Links */}
                    <div className="flex flex-col text-white">
                        {isSubSite ? (
                            <>
                                <Link 
                                    to="/" 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-bold text-amber-300 hover:bg-white/5 transition-colors"
                                >
                                    Cổng Pháp luật quốc gia
                                </Link>
                                <Link 
                                    to={homeUrl} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-semibold hover:bg-white/5 transition-colors"
                                >
                                    Trang chủ
                                </Link>
                                <Link 
                                    to={`${homeUrl}/gioi-thieu`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-semibold hover:bg-white/5 transition-colors"
                                >
                                    Giới thiệu
                                </Link>
                                <Link
                                    to={`${homeUrl}/tin-tuc`}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="px-5 py-3.5 border-b border-white/5 font-semibold hover:bg-white/5 transition-colors"
                                >
                                    Tin tức
                                </Link>
                                {showMultimedia && (
                                    <>
                                        <Link
                                            to={`${homeUrl}/video`}
                                            onClick={() => setIsSidebarOpen(false)}
                                            className="px-5 py-3.5 border-b border-white/5 font-semibold hover:bg-white/5 transition-colors"
                                        >
                                            Multimedia
                                        </Link>
                                    </>
                                )}
                                <Link 
                                    to={`${homeUrl}/van-ban`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                >
                                    Văn bản pháp luật
                                </Link>
                                {!hideDraftNav && (
                                    <Link 
                                        to={`${homeUrl}/du-thao`} 
                                        onClick={() => setIsSidebarOpen(false)} 
                                        className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                    >
                                        Lấy ý kiến dự thảo
                                    </Link>
                                )}
                                {specialNav ? specialNav.map((item, idx) => {
                                    const groupKey = `special_nav_${item.path || item.label || idx}`;
                                    const hasChildren = item.children && item.children.length > 0;
                                    const isExpanded = !!mobileNavExpanded[groupKey];

                                    if (hasChildren) {
                                        return (
                                            <div className="border-b border-white/5" key={groupKey}>
                                                <button
                                                    onClick={() => toggleMobileNavGroup(groupKey)}
                                                    className="w-full flex items-center justify-between px-5 py-3.5 font-bold hover:bg-white/5 transition-colors text-left text-white"
                                                >
                                                    <span>{item.label}</span>
                                                    <ChevronDown
                                                        size={16}
                                                        className={`transition-transform duration-300 text-gray-400 ${
                                                            isExpanded ? 'rotate-180' : ''
                                                        }`}
                                                    />
                                                </button>
                                                <div
                                                    className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${
                                                        isExpanded ? 'max-h-[500px]' : 'max-h-0'
                                                    }`}
                                                >
                                                    {item.children.map((c) => (
                                                        <Link
                                                            key={c.path}
                                                            to={`${homeUrl}/${c.path}`}
                                                            onClick={() => setIsSidebarOpen(false)}
                                                            className="block px-8 py-2.5 text-sm text-gray-300 border-b border-white/5 last:border-b-0 hover:text-white hover:bg-white/5 transition-colors"
                                                        >
                                                            {c.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={groupKey}
                                            to={`${homeUrl}/${item.path}`}
                                            onClick={() => setIsSidebarOpen(false)}
                                            className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors block text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                }) : (
                                <>
                                <Link 
                                    to={`${homeUrl}/pho-bien-giao-duc`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                >
                                    Phổ biến, giáo dục pháp luật
                                </Link>
                                <Link 
                                    to={`${homeUrl}/tro-giup-phap-ly`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                >
                                    Trợ giúp pháp lý
                                </Link>
                                <Link 
                                    to={`${homeUrl}/ho-tro-phap-ly-doanh-nghiep`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                >
                                    Hỗ trợ pháp lý doanh nghiệp
                                </Link>
                                </>
                                )}
                                <Link 
                                    to={`${homeUrl}/hoi-dap`} 
                                    onClick={() => setIsSidebarOpen(false)} 
                                    className="px-5 py-3.5 border-b border-white/5 font-medium hover:bg-white/5 transition-colors"
                                >
                                    Hỏi đáp
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to={homeUrl} onClick={() => setIsSidebarOpen(false)} className="px-5 py-4 border-b border-white/5 font-bold hover:bg-white/5 transition-colors">Trang chủ</Link>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('gioiThieu')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Giới thiệu
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.gioiThieu ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.gioiThieu ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/gioi-thieu" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Giới thiệu chung</Link>
                                        <Link to="/tam-nhin" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tầm nhìn định hướng</Link>
                                        <Link to="/gioi-thieu/thu-ngo" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Thư ngỏ</Link>
                                        <Link to="/gioi-thieu/chuc-nang-nhiem-vu" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chức năng nhiệm vụ</Link>
                                        <Link to="/huong-dan-su-dung" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Hướng dẫn sử dụng</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('tienIch')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Tin tức
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.tienIch ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.tienIch ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/tin-tuc/noi-bat" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tin tức nổi bật</Link>
                                        <Link to="/tin-tuc/toa-dam-su-kien" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tọa đàm - Sự kiện</Link>
                                        <Link to="/pho-bien-giao-duc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Phổ biến, giáo dục pháp luật</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('multimedia')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Multimedia
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.multimedia ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.multimedia ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/infographic" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Infographic</Link>
                                        <Link to="/radio" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Radio pháp luật</Link>
                                        <Link to="/anh" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Ảnh</Link>
                                        <Link to="/video" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Video</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('vanBan')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Văn bản pháp luật
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.vanBan ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.vanBan ? 'max-h-[500px]' : 'max-h-0'}`}>
                                        <Link to="/van-ban/tim-kiem" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Danh sách Văn bản QPPL</Link>
                                        <Link to="/van-ban/hieu-luc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Văn bản có hiệu lực trong tháng</Link>
                                        <Link to="/van-ban/het-hieu-luc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Văn bản hết hiệu lực trong tháng</Link>
                                        <Link to="/van-ban/moi-ban-hanh" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Văn bản mới ban hành / Hợp nhất</Link>
                                        <Link to="/van-ban/chu-y" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Văn bản được chú ý</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('troGiupPhapLy')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Trợ giúp pháp lý
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.troGiupPhapLy ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.troGiupPhapLy ? 'max-h-[800px]' : 'max-h-0'}`}>
                                        <Link to="/tro-giup-phap-ly" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Giới thiệu chung</Link>
                                        <Link to="/tro-giup-phap-ly/lich-su-phat-trien" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Lịch sử hình thành và phát triển</Link>
                                        <Link to="/tro-giup-phap-ly/chuc-nang-nhiem-vu" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chức năng, nhiệm vụ</Link>
                                        <Link to="/tro-giup-phap-ly/co-cau-to-chuc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Cơ cấu tổ chức</Link>
                                        <Link to="/tro-giup-phap-ly/to-chuc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tổ chức thực hiện TGPL</Link>
                                        <Link to="/tro-giup-phap-ly/nguoi-thuc-hien" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Người thực hiện TGPL</Link>
                                        <Link to="/tro-giup-phap-ly/danh-ba" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Danh bạ điện tử TGPL</Link>
                                        <Link to="/tro-giup-phap-ly/tin-tuc" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tin tức hoạt động TGPL</Link>
                                        <Link to="/tro-giup-phap-ly/chi-dao-dieu-hanh" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chỉ đạo điều hành</Link>
                                        <Link to="/tro-giup-phap-ly/vu-viec-dien-hinh" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Vụ việc điển hình</Link>
                                        <Link to="/tro-giup-phap-ly/bao-cao-cong-tac" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Báo cáo công tác</Link>
                                        <Link to="/tro-giup-phap-ly/huong-dan-nghiep-vu" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Hướng dẫn nghiệp vụ</Link>
                                        <Link to="/tro-giup-phap-ly/nghien-cuu-trao-doi" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Nghiên cứu trao đổi</Link>
                                        <Link to="/tro-giup-phap-ly/video" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Video phóng sự</Link>
                                        <Link to="/tro-giup-phap-ly/an-pham" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Ấn phẩm TGPL</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('hoiDap')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Hỏi đáp pháp luật
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.hoiDap ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.hoiDap ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/cau-hoi-phap-luat" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Danh sách câu hỏi</Link>
                                        <Link to="/cau-hoi-phap-luat/hoi-dap-phap-luat" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Hỏi đáp pháp luật</Link>
                                        <Link to="/cau-hoi-phap-luat/chu-de" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chủ đề nổi bật</Link>
                                        <Link to="/cau-hoi-phap-luat/chuyen-gia" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chuyên gia tư vấn</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('hoTro')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Diễn đàn
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.hoTro ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.hoTro ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/dien-dan" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Diễn đàn</Link>
                                        <Link to="/dien-dan/thong-ke" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Thống kê</Link>
                                        <Link to="/dien-dan/su-kien" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Buổi phát trực tuyến</Link>
                                        <Link to="/ho-tro-phap-ly-doanh-nghiep" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Hỗ trợ pháp lý doanh nghiệp</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('phanAnh')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Phản ánh, kiến nghị
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.phanAnh ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.phanAnh ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/phan-anh-kien-nghi" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Phản ánh kiến nghị</Link>
                                        <Link to="/phan-anh-kien-nghi/huong-dan" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Hướng dẫn gửi phản ánh</Link>
                                        <Link to="/phan-anh-kien-nghi/tao-moi" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Gửi phản ánh mới</Link>
                                        <Link to="/phan-anh-kien-nghi?tab=search" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Tra cứu phản ánh</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <button onClick={() => toggleMobileNavGroup('khaoSat')} className="w-full flex items-center justify-between px-5 py-4 font-bold hover:bg-white/5 transition-colors">
                                        Khảo sát
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${mobileNavExpanded.khaoSat ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 bg-[#0f2350] ${mobileNavExpanded.khaoSat ? 'max-h-96' : 'max-h-0'}`}>
                                        <Link to="/chu-de-khao-sat" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Chủ đề khảo sát</Link>
                                        <Link to="/khao-sat" onClick={() => setIsSidebarOpen(false)} className="block px-8 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5">Danh sách cuộc khảo sát</Link>
                                    </div>
                                </div>

                                <div className="border-b border-white/5">
                                    <Link to="/hien-ke" onClick={() => setIsSidebarOpen(false)} className="block px-5 py-4 font-bold hover:bg-white/5 transition-colors">Hiến kế xây dựng và thi hành pháp luật</Link>
                                </div>

                                <div className="border-b border-white/5">
                                    <Link to="/chuyen-doi-so" onClick={() => setIsSidebarOpen(false)} className="block px-5 py-4 font-bold hover:bg-white/5 transition-colors">Chuyển đổi số trong Xây dựng và Thi hành pháp luật</Link>
                                </div>

                                <div className="border-b border-white/5">
                                    <Link to="/du-thao" onClick={() => setIsSidebarOpen(false)} className="block px-5 py-4 font-bold hover:bg-white/5 transition-colors">Dự thảo VBQPPL</Link>
                                </div>

                                <div className="border-b border-white/5">
                                    <Link to="/ai-phap-luat" onClick={() => setIsSidebarOpen(false)} className={`block px-5 py-4 font-bold hover:bg-white/5 transition-colors ${isAIPhapLuatActive ? 'bg-white/10' : ''}`}>AI pháp luật</Link>
                                </div>
                            </>
                        )}

                        {/* Additional utilities */}
                        <div className="mt-4 pt-4 border-t border-white/10 px-5 space-y-4 font-bold">
                            <a href="#" className="flex items-center gap-2 text-white hover:text-cyan-400">
                                International
                            </a>

                            {!displayUser ? (
                                <Link to="/dang-nhap" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-2 text-white hover:text-cyan-400">
                                    <User size={18} /> Đăng nhập
                                </Link>
                            ) : (
                                <div className="space-y-4">
                                    <Link to="/ca-nhan/ho-so" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-2 text-white hover:text-cyan-400">
                                        <LayoutDashboard size={18} /> Khu vực cá nhân
                                    </Link>
                                    <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300">
                                        <LogOut size={18} /> Đăng xuất
                                    </button>
                                </div>
                            )}

                            {/* Search */}
                            <div className="relative mt-6 pt-4">
                                <Search size={18} className="absolute left-3 top-[30px] text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm..."
                                    className="w-full py-2.5 pl-10 pr-4 bg-white/10 border border-white/20 rounded-full text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400 transition-colors"
                                />
                            </div>

                            {/* Chọn Cổng truy cập */}
                            <div className="pt-4 mt-2 border-t border-white/10">
                                <label htmlFor="portal-switcher" className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-300 mb-2">
                                    <Building2 size={15} /> Chọn Cổng truy cập
                                </label>
                                <div className="relative">
                                    <select
                                        id="portal-switcher"
                                        value={PORTALS.find((p) => p.homeUrl === homeUrl)?.homeUrl ?? ''}
                                        onChange={(e) => {
                                            setIsSidebarOpen(false);
                                            navigate(e.target.value);
                                        }}
                                        className="w-full appearance-none py-2.5 pl-4 pr-10 bg-white/10 border border-white/20 rounded-lg text-sm font-medium text-white outline-none focus:border-cyan-400 transition-colors cursor-pointer"
                                    >
                                        {!PORTALS.some((p) => p.homeUrl === homeUrl) && <option value="" disabled className="text-gray-900">-- Chọn Cổng --</option>}
                                        {PORTALS.map((p) => (
                                            <option key={p.id} value={p.homeUrl} className="text-gray-900">{p.label}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
