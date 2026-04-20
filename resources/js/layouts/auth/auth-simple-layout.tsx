import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const clouds = [
    { left: '6%', top: '14%', width: 220, height: 74, delay: '0s', duration: '28s' },
    { left: '24%', top: '30%', width: 170, height: 58, delay: '4s', duration: '24s' },
    { left: '58%', top: '12%', width: 210, height: 68, delay: '2s', duration: '30s' },
    { left: '70%', top: '36%', width: 180, height: 62, delay: '6s', duration: '26s' },
];

const petals = [
    { left: '12%', top: '22%', delay: '0s', duration: '16s' },
    { left: '20%', top: '8%', delay: '3s', duration: '18s' },
    { left: '38%', top: '18%', delay: '1.5s', duration: '15s' },
    { left: '52%', top: '10%', delay: '5s', duration: '17s' },
    { left: '64%', top: '26%', delay: '2s', duration: '19s' },
    { left: '79%', top: '14%', delay: '6s', duration: '16s' },
    { left: '86%', top: '32%', delay: '4s', duration: '20s' },
    { left: '92%', top: '18%', delay: '7s', duration: '18s' },
];

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#a7d8ff_0%,#d8ecff_34%,#f8efe4_72%,#ffe1df_100%)] p-6 md:p-10 dark:bg-[linear-gradient(180deg,#1c2942_0%,#25375e_34%,#5a4167_72%,#221c33_100%)]">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.28)_55%,rgba(255,216,214,0.1)_100%)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,177,214,0.04)_52%,rgba(0,0,0,0.12)_100%)]" />
                <div className="absolute top-[10%] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,246,203,0.95)_0%,rgba(255,197,146,0.58)_46%,rgba(255,197,146,0)_74%)] blur-[1px] dark:bg-[radial-gradient(circle,rgba(255,210,160,0.38)_0%,rgba(255,165,160,0.18)_45%,rgba(255,165,160,0)_72%)]" />
                {clouds.map((cloud, index) => (
                    <div
                        key={`${cloud.left}-${cloud.top}-${index}`}
                        className="auth-cloud auth-cloud-drift absolute rounded-full bg-white/55 blur-sm dark:bg-white/10"
                        style={{
                            left: cloud.left,
                            top: cloud.top,
                            width: cloud.width,
                            height: cloud.height,
                            animationDelay: cloud.delay,
                            animationDuration: cloud.duration,
                        }}
                    >
                        <span className="absolute top-[-16%] left-[12%] h-[68%] w-[36%] rounded-full bg-inherit" />
                        <span className="absolute top-[-28%] left-[38%] h-[82%] w-[34%] rounded-full bg-inherit" />
                        <span className="absolute top-[-10%] right-[12%] h-[62%] w-[28%] rounded-full bg-inherit" />
                    </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 h-[32%] bg-[linear-gradient(180deg,rgba(56,94,158,0)_0%,rgba(41,73,132,0.16)_30%,rgba(47,59,76,0.34)_100%)] dark:bg-[linear-gradient(180deg,rgba(38,24,56,0)_0%,rgba(23,26,56,0.22)_34%,rgba(12,16,28,0.72)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(180deg,rgba(47,59,76,0)_0%,rgba(47,59,76,0.92)_100%)] [clip-path:polygon(0_78%,8%_66%,15%_74%,24%_56%,33%_70%,42%_48%,52%_72%,61%_54%,70%_74%,79%_46%,88%_68%,100%_58%,100%_100%,0_100%)] dark:bg-[linear-gradient(180deg,rgba(12,16,28,0)_0%,rgba(12,16,28,0.98)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[linear-gradient(180deg,rgba(89,193,183,0)_0%,rgba(89,193,183,0.16)_100%)] dark:bg-[linear-gradient(180deg,rgba(255,157,196,0)_0%,rgba(255,157,196,0.08)_100%)]" />
                {petals.map((petal, index) => (
                    <span
                        key={`${petal.left}-${petal.top}-${index}`}
                        className="auth-petal auth-petal-fall absolute h-4 w-3 rounded-[999px_999px_999px_0] bg-[#ffb7c7]/75 shadow-[0_0_12px_rgba(255,183,199,0.2)] dark:bg-[#ff9dba]/60"
                        style={{
                            left: petal.left,
                            top: petal.top,
                            animationDelay: petal.delay,
                            animationDuration: petal.duration,
                        }}
                    />
                ))}
            </div>
            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-sm border border-white/55 bg-white/84 shadow-[0_22px_60px_rgba(30,45,62,0.16)] backdrop-blur-sm dark:border-white/8 dark:bg-[#111820]/78 dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)] lg:grid-cols-[1.1fr_0.9fr]">
                <div className="hidden bg-[linear-gradient(180deg,rgba(89,193,183,0.95)_0%,rgba(61,161,152,0.88)_100%)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="space-y-4">
                        <p className="text-xs font-bold tracking-[0.22em] uppercase">
                            Sistema de inventario
                        </p>
                        <h2 className="max-w-sm text-4xl leading-tight font-semibold">
                            Controla usuarios, productos y ventas desde un solo panel.
                        </h2>
                        <p className="max-w-md text-sm leading-6 text-white/88">
                            Una interfaz sobria, clara y pensada para trabajo diario
                            en escritorio y movil.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="rounded-sm border border-white/20 bg-white/12 p-4 backdrop-blur-sm">
                            <p className="text-2xl font-bold">24/7</p>
                            <p className="mt-1 text-white/80">Acceso a la cuenta</p>
                        </div>
                        <div className="rounded-sm border border-white/20 bg-white/12 p-4 backdrop-blur-sm">
                            <p className="text-2xl font-bold">100%</p>
                            <p className="mt-1 text-white/80">Control de usuarios</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center p-6 md:p-10">
                    <div className="w-full max-w-sm">
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col items-center gap-4">
                                <Link
                                    href={home()}
                                    className="flex flex-col items-center gap-3 font-medium"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary shadow-[inset_0_-2px_0_rgba(0,0,0,0.14)]">
                                        <AppLogoIcon className="size-8 fill-current text-white" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                                            Almacen
                                        </p>
                                        <span className="text-sm font-semibold text-foreground">
                                            Panel de inventario
                                        </span>
                                    </div>
                                </Link>

                                <div className="space-y-2 text-center">
                                    <h1 className="text-2xl font-semibold text-foreground">
                                        {title}
                                    </h1>
                                    <p className="text-center text-sm leading-6 text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            </div>
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
