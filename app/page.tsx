"use client";

import React from 'react';

export default function SpotifyClone() {
  return (
    <main className="min-h-screen bg-[#121212] text-white flex flex-col items-center selection:bg-[#1ed760]/30 font-sans antialiased">
      
      {/* SPACING ADJUSTMENT: 
          - pt-[80px]: Creates the exact gap from the top of the screen to the logo.
          - mb-[40px]: Sets the gap between the logo and the "Welcome back" heading.
      */}
      <header className="w-full pt-[75px] mb-[10px] mt-[40px] flex justify-center">
        <img 
          src="spotify.png" 
          alt="Spotify Logo" 
          className="h-[33px] w-auto object-contain" 
        />
      </header>

      {/* MAIN CONTENT AREA */}
      <section className="w-full max-w-[340px] flex flex-col items-center px-4">
        
        {/* HEADING: Extra Bold/Black weight as requested */}
        <h1 className="text-[35px] sm:text-[44px] font-black mb-8 tracking-tighter text-center  ">
          Welcome back
        </h1>

        {/* EMAIL FORM */}
        <div className="w-full space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold">Email</label>
            <input 
              type="text" 
              className="w-full bg-[#121212] border border-[#727272] rounded-[4px] py-[11px] px-3 text-white focus:border-white focus:ring-1  hover:focus:ring-white outline-none transition-all"
            />
          </div>

          <button className="w-full py-[12px] bg-[#1ed760] text-black font-bold rounded-full text-[15px] hover:scale-[1.02] active:scale-95 transition-all">
            Continue
          </button>
        </div>

        {/* DIVIDER */}
        <div className="relative flex py-8 items-center w-full">
          <div className="flex-grow border-t border-[#292929]"></div>
          <span className="flex-shrink mx-4 text-[13px] font-bold text-gray-500">or</span>
          <div className="flex-grow border-t border-[#292929]"></div>
        </div>

        {/* SOCIAL BUTTONS */}
        <div className="w-full space-y-2.5">
          <button className="w-full flex items-center justify-center relative py-[11px] border border-[#727272] rounded-full font-bold text-[14px] hover:scale-[1.03] transition-colors">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="absolute left-5 w-5 h-5" alt="" />
            Continue with Google
          </button>

          <button className="w-full flex items-center justify-center relative py-[11px] border border-[#727272] rounded-full font-bold text-[14px] hover:scale-[1.03] transition-colors">
             <svg className="absolute left-5 w-6 h-6 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
               <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
             </svg>
            Continue with Facebook
          </button>

          <button className="w-full flex items-center justify-center relative py-[11px] border border-[#727272] rounded-full font-bold text-[14px] hover:scale-[1.03] transition-colors">
            <svg viewBox="0 0 384 512" className="absolute left-5 w-4 h-4 fill-current"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Continue with Apple
          </button>
        </div>

        {/* SIGN UP SECTION */}
        <div className="mt-10 text-center w-full">
          <p className="text-[14px] text-[#b3b3b3] font-normal mb-2">
            Don't have an account?
          </p>
          <a href="#" className="text-white font-bold text-[15px] hover:underline decoration-2 underline-offset-4 transition-all">
            Sign up
          </a>
        </div>

        {/* LEGAL FOOTER: Consistent with image_97c131.png */}
        <footer className="mt-16 pb-12 w-full text-center">
          <p className="text-[10px] text-[#a7a7a7] leading-relaxed">
            This site is protected by reCAPTCHA and the Google{' '}
            <a href="#" className="underline hover:text-white transition-colors">Privacy Policy</a> and{' '}
            <a href="#" className="underline hover:text-white transition-colors">Terms of Service</a> apply.
          </p>
        </footer>

      </section>
    </main>
  );
}