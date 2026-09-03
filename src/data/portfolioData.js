export const personalInfo = {
    name: 'Abdelrahman',
    nameDisplay: 'Abdo.',
    role: 'Frontend Developer',
    tagline: 'Selected Works 2026',
    description:
        'A frontend developer from Egypt focusing on high-quality web experiences. Bridging the gap between pixel-perfect layouts and clean, modular code.',
    location: 'Cairo, Egypt 🇪🇬',
    email: 'abdelrahmanmo147@gmail.com',
    github: 'https://github.com/3bdo168',
    linkedin: 'https://www.linkedin.com/in/abdo-mohamed-82721934a/',
    whatsapp: 'https://wa.me/201091873443',
    cvUrl: '/cv.html',
}

export const projects = [
    {
        id: 1,
        num: '01',
        title: 'Santafe',
        subtitle: 'Restaurant Management System',
        description:
            'A full-scale multi-branch restaurant system with real-time orders, RBAC, coupon management, and Paymob payment integration.',
        tags: ['React', 'Firebase', 'Tailwind', 'Paymob'],
        size: 'large',
        annotation: null,
    },
    {
        id: 2,
        num: '02',
        title: 'Athr Agency',
        subtitle: 'Digital Marketing Agency',
        description:
            'Agency website with admin dashboard, custom pricing builder, dark mode, and Firebase Auth.',
        tags: ['React', 'Vite', 'Tailwind v4', 'Firebase'],
        size: 'small',
        annotation: 'CONCEPTUAL STUDY NO. 02',
    },
    {
        id: 3,
        num: '03',
        title: 'Skintopia',
        subtitle: 'Skincare E-commerce',
        description:
            'E-commerce platform for Egyptian skincare brand with Cloudinary, Firebase, and local payment integrations.',
        tags: ['React', 'Firebase', 'Cloudinary'],
        size: 'full',
        annotation: 'Grid broken here',
    },
]

export const skills = [
    {
        category: 'Frontend',
        items: ['React 19', 'Next.js', 'Tailwind v4', 'Framer Motion', 'TypeScript'],
    },
    {
        category: 'Backend & DB',
        items: ['Firebase', 'Firestore', 'Node.js', 'PostgreSQL'],
    },
    {
        category: 'Integrations',
        items: ['Paymob', 'Cloudinary', 'Google Auth', 'Vodafone Cash'],
    },
]

export const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
]