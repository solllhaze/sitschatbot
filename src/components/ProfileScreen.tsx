import React from 'react';
import {
  Check,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import type { CampusName, ProgramCode, StudentProfile } from '../types/chatbot';
import { AssistantAvatar } from './AssistantAvatar';
import { SITSLogo } from './SITSLogo';

interface ProfileScreenProps {
  profile: StudentProfile;
  onUpdateProfile: (next: StudentProfile) => void;
  onStartChat: () => void;
}

const CAMPUSES: CampusName[] = [
  'Digos Main Campus',
  'Sta. Cruz Campus',
  'Sulop Campus',
];

const PROGRAMS: { code: ProgramCode; label: string }[] = [
  { code: 'BSIT', label: 'BS in Information Technology' },
  { code: 'DIT', label: 'Diploma in Information Technology' },
  { code: 'ACT', label: 'Associate of Computer Technology' },
];

const YEAR_LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

const STATUS_OPTIONS: StudentProfile['membershipStatus'][] = [
  'Regular Member',
  'Prospective Member',
  'Officer',
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  onUpdateProfile,
  onStartChat,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 lg:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-[#17243A] text-2xl sm:text-3xl tracking-tight">
            Your SITS Profile
          </h1>
          <p className="text-sm text-[#5E6E85] mt-0.5">
            Set your campus and program so Solair tailors answers for you.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartChat}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#17243A] hover:bg-[#1749B5] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Back to Chat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Digital SITS Companion Card + Official Org Info */}
        <div className="lg:col-span-5 space-y-5">
          {/* Playful Blue SITS Digital Companion Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#4C91F5] via-[#3478E8] to-[#1749B5] text-white p-6 shadow-[0_14px_34px_rgba(23,73,181,0.24)] relative overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <SITSLogo size={38} className="rounded-xl shrink-0" />
                <div>
                  <p className="font-display font-bold text-sm leading-tight">
                    Solair · SITS Companion
                  </p>
                  <p className="text-[11px] text-white/80">
                    DSSC Computing Department
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold bg-white/18 px-3 py-1 rounded-xl">
                {profile.program}
              </span>
            </div>

            <div className="mt-6 flex items-end justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs text-white/75">{profile.membershipStatus}</p>
                <p className="font-display font-bold text-xl leading-tight">
                  {profile.yearLevel} Student
                </p>
                <p className="text-xs text-white/90">{profile.campus}</p>
              </div>
              <div className="-mb-2 -mr-1 shrink-0">
                <AssistantAvatar size="lg" mood="happy" />
              </div>
            </div>
          </div>

          {/* SITS Info Card */}
          <div className="bg-white rounded-3xl p-6 space-y-4 shadow-[0_6px_24px_rgba(52,120,232,0.06)]">
            <div>
              <h2 className="font-display font-bold text-[#17243A] text-base">
                Society of Information Technology Students
              </h2>
              <p className="text-xs text-[#5E6E85] mt-0.5">
                Davao del Sur State College
              </p>
            </div>

            <a
              href="https://www.facebook.com/SITS.DSSC"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#1749B5] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Visit Official SITS Facebook Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Clean Student Preference Controls */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 space-y-6 shadow-[0_6px_24px_rgba(52,120,232,0.06)]">
          {/* Campus Selector */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-bold text-[#17243A]">
              <MapPin className="w-4 h-4 text-[#3478E8]" />
              <span>Your DSSC Campus</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CAMPUSES.map((campus) => {
                const selected = profile.campus === campus;
                return (
                  <button
                    key={campus}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, campus })}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-left flex items-center justify-between gap-2 transition-all ${
                      selected
                        ? 'bg-[#3478E8] text-white shadow-[0_4px_14px_rgba(52,120,232,0.28)]'
                        : 'bg-[#F4F8FF] text-[#5E6E85] hover:text-[#17243A] hover:bg-[#EAF3FF]'
                    }`}
                  >
                    <span>{campus.replace(' Campus', '')}</span>
                    {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Program Selector */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-bold text-[#17243A]">
              <GraduationCap className="w-4 h-4 text-[#3478E8]" />
              <span>Computing Program</span>
            </label>
            <div className="grid grid-cols-1 gap-2">
              {PROGRAMS.map((prog) => {
                const selected = profile.program === prog.code;
                return (
                  <button
                    key={prog.code}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, program: prog.code })}
                    className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-left flex items-center justify-between gap-3 transition-all ${
                      selected
                        ? 'bg-[#EAF3FF] text-[#1749B5] ring-2 ring-[#3478E8]'
                        : 'bg-[#F4F8FF] text-[#5E6E85] hover:text-[#17243A] hover:bg-[#EAF3FF]/60'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-semibold">
                      {prog.code}{' '}
                      <span className="font-normal opacity-85">— {prog.label}</span>
                    </span>
                    {selected && <Check className="w-4 h-4 shrink-0 text-[#3478E8]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year Level & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-sm font-bold text-[#17243A]">
                Year Level
              </span>
              <div className="grid grid-cols-2 gap-2">
                {YEAR_LEVELS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, yearLevel: yr })}
                    className={`min-h-[42px] px-3 py-2 rounded-2xl text-xs font-semibold transition-colors ${
                      profile.yearLevel === yr
                        ? 'bg-[#3478E8] text-white'
                        : 'bg-[#F4F8FF] text-[#5E6E85] hover:text-[#17243A]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-bold text-[#17243A]">
                Role in SITS
              </span>
              <div className="space-y-1.5">
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() =>
                      onUpdateProfile({ ...profile, membershipStatus: status })
                    }
                    className={`w-full min-h-[40px] px-3.5 py-2 rounded-2xl text-xs font-semibold text-left transition-colors ${
                      profile.membershipStatus === status
                        ? 'bg-[#3478E8] text-white'
                        : 'bg-[#F4F8FF] text-[#5E6E85] hover:text-[#17243A]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
