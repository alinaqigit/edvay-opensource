'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const Home = dynamic(() => import('@/views/Home'), { ssr: false });
const EnterprisePage = dynamic(() => import('@/views/EnterprisePage'), { ssr: false });
const LandPage = dynamic(() => import('@/views/LandPage'), { ssr: false });
const LLMChat = dynamic(() => import('@/views/LLMChat'), { ssr: false });
const Signup = dynamic(() => import('@/views/Signup'), { ssr: false });
const Signin = dynamic(() => import('@/views/Signin'), { ssr: false });
const Onboarding = dynamic(() => import('@/views/Onboarding'), { ssr: false });
const Careers = dynamic(() => import('@/views/Careers'), { ssr: false });
const CareersApply = dynamic(() => import('@/views/CareersApply'), { ssr: false });

export function HomeClient() {
  return <Home />;
}

export function EnterprisePageClient() {
  return <EnterprisePage />;
}

export function LandPageClient() {
  return <LandPage />;
}

export function LLMChatClient() {
  return <LLMChat />;
}

export function SignupClient() {
  return <Signup />;
}

export function SigninClient() {
  return <Signin />;
}

export function OnboardingClient() {
  return <Onboarding />;
}

export function CareersClient() {
  return <Careers />;
}

export function CareersApplyClient() {
  return <CareersApply />;
}
