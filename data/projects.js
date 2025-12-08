export const projects = [
    {
        id: 1,
        slug: "antrian-billiard",
        title: "Billiard Reservation System",
        shortDesc: "Modern web-based billiard table reservation system built with React.js, Node.js/Express, and MariaDB.",
        fullDesc: "A comprehensive Billiard Reservation System designed to modernize table bookings. The system features separate portals for customers and admins, real-time table availability tracking, and secure payment processing. Admin capabilities include interactive table management, promotion handling, and detailed revenue analytics. Developed with AI assistance.",
        features: [
            "Customer & Admin Portals",
            "Real-time Table Availability",
            "Interactive Admin Dashboard",
            "Secure Reservation & Payments",
            "Promotion & Coupon System",
            "Comprehensive Revenue Reports"
        ],
        tech: ["React.js", "Node.js", "Express", "MariaDB", "Tailwind CSS"],
        color: "bg-emerald-900",
        isFeatured: true,
        image: "/projects/antrian-billiard.png", // Placeholder path
        demoLink: "#", // Placeholder
        repoLink: "https://github.com/adrianobwn/antrian-billiard", // Example
    },
    {
        id: 2,
        slug: "sistem-manajemen-kost",
        title: "Sistem Manajemen Kost",
        shortDesc: "Comprehensive boarding house management system with booking, payment, and admin dashboard.",
        fullDesc: "A complete solution for managing boarding house operations. Features a dual-role interface: prospective tenants can browse rooms, book, and upload payment proofs, while admins can manage room availability, verify payments, and oversee resident data. Built to streamline the rental process from onboarding to monthly payments. Developed with AI assistance.",
        features: [
            "Role-based Dashboard (Admin & User)",
            "Room Booking & Availability Management",
            "Payment Proof Upload & Verification",
            "Room Type & Facility Management",
            "Tenant Onboarding Automation"
        ],
        tech: ["React.js", "Tailwind CSS", "Node.js", "Express", "Prisma"],
        color: "bg-blue-600",
        isFeatured: true,
        image: "/projects/kost-pakLe.png",
        demoLink: "#",
        repoLink: "https://github.com/adrianobawan/kostPay",
    },
    {
        id: 3,
        slug: "absensi-mahasiswa",
        title: "Sistem Absensi Mahasiswa",
        shortDesc: "Web-based attendance platform featuring camera verification and real-time tracking.",
        fullDesc: "A comprehensive student attendance system designed to modernize campus monitoring. It utilizes webcam-based verification for secure attendance, supports multi-role access (Admin, Lecturer, Student), and provides real-time reporting. Built with a modern tech stack to ensure performance and scalability. Developed with AI assistance.",
        features: [
            "Camera-based Attendance Verification",
            "Multi-role Dashboard (Admin, Lecturer, Student)",
            "Real-time Attendance Tracking",
            "Class & Schedule Management",
            "Automated Attendance Reports"
        ],
        tech: ["TypeScript", "Tailwind CSS", "Node.js", "Express", "MySQL"],
        color: "bg-blue-600",
        isFeatured: true,
        image: "/projects/absensi-kampus.png",
        demoLink: "#",
        repoLink: "https://github.com/adrianobwn/absensi-kampus",
    },
    {
        id: 4,
        slug: "klinik-sehat",
        title: "Klinik Sehat",
        shortDesc: "Comprehensive clinic management system with role-based dashboards for Admins, Doctors, and Patients.",
        fullDesc: "A complete healthcare management solution designed to streamline clinic operations. Features specific interfaces for administrators to manage users and queues, doctors to handle schedules and medical records, and patients to book appointments and consult online. Built with a focus on user experience and real-time updates. Developed with AI assistance.",
        features: [
            "Role-based Dashboards (Admin/Doctor/Patient)",
            "Digital Queue Management",
            "Online Appointment Booking",
            "Electronic Medical Records (EMR)",
            "Real-time Notifications"
        ],
        tech: ["React.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Supabase"],
        color: "bg-emerald-900", // Matches the clinic's green theme
        isFeatured: false,
        image: "/projects/klinik-sehat.png", // Start with a placeholder or update to your actual image path
        demoLink: "#",
        repoLink: "https://github.com/adrianobwn/klinik-sehat"
    },
    {
        id: 5,
        slug: "flutter-todo-list",
        title: "Flutter To-Do List",
        shortDesc: "A daily task management app built with Flutter and AI assistance.", // Ditambahkan di sini
        fullDesc: "A productivity app designed to streamline your daily task management. Developed with the assistance of AI, this application features a modern Material Design 3 interface, supports full CRUD (Create, Read, Update, Delete) operations, and provides a responsive, intuitive user experience.",
        features: [
            "Task Management (CRUD)",
            "Completion Status Tracking",
            "Material Design 3 Theme",
            "Google Fonts Integration"
        ],
        tech: ["Flutter", "Dart", "AI Assistance", "Google Fonts"], // Ditambahkan di sini
        color: "bg-indigo-500",
        isFeatured: false,
        image: "/projects/to-do-list.png",
        demoLink: "#",
        repoLink: "https://github.com/adrianobwn/to-do-list",
    },
    {
        id: 6,
        slug: "e-hima-vote",
        title: "E-Hima Vote",
        shortDesc: "Mobile voting application for Informatics Student Association elections.",
        fullDesc: "A comprehensive mobile voting solution built with React Native and Expo. Features secure student authentication, real-time vote synchronization using Firebase, and a modern, responsive interface for seamless election participation.",
        features: [
            "Secure Authentication",
            "Real-time Voting",
            "Student Verification",
            "Candidate Profiles"
        ],
        tech: ["React Native", "Expo", "Firebase", "TypeScript"],
        color: "bg-[#97B2DE]",
        isFeatured: false,
        image: "/projects/e-hima-vote.png",
        demoLink: "#",
        repoLink: "https://github.com/adrianobwn/e-himavote-mobile",
    },
    {
        id: 7,
        slug: "gayaku-id",
        title: "GayaKu.id",
        shortDesc: "Modern fashion e-commerce platform built with Laravel.",
        fullDesc: "A complete e-commerce solution for fashion retail featuring a responsive design. Includes comprehensive features such as distinct user and admin panels, product category management (T-Shirts, Shirts, Pants, Outerwear), secure shopping cart and checkout flows, and order tracking. Built with a robust Laravel backend and styled with TailwindCSS.",
        features: [
            "User & Admin Dashboards",
            "Product Catalog & Categories",
            "Shopping Cart & Secure Checkout",
            "Order Management System"
        ],
        tech: ["Laravel", "TailwindCSS", "Alpine.js", "MySQL", "Blade Templates"],
        color: "bg-red-500",
        isFeatured: false,
        image: "/projects/gayaku-id.png",
        demoLink: "#",
        repoLink: "https://github.com/adrianobwn/gayaKu.id",
    },
];
