"use client";

import { useState, useEffect } from 'react';

import { getUserBalance } from '../muapi';

export default function DesignAgentStudio({ apiKey, isHeaderVisible, onToggleHeader }) {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    sessionStorage.setItem("fromDesignAgent", "true");
    if (!apiKey) return;
    localStorage.setItem("token", apiKey);
    
    const fetchUser = async () => {
      try {
        const data = await getUserBalance(apiKey);
        setUserData({
          username: data.email?.split('@')[0] || 'Studio User',
          email: data.email,
          balance: data.balance || 0
        });
      } catch (err) {
        console.error('Failed to fetch user data for Design Agent:', err);
      }
    };

    fetchUser();
  }, [apiKey]);

  return (
    <div className="h-full w-full bg-black overflow-hidden design-agent-studio flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-2xl font-bold mb-4">Design Agent</h1>
        <p className="text-gray-400">The CreativeCanvas component from the design-agent package is not available.</p>
        <p className="text-gray-400 text-sm mt-2">Please build the design-agent package from packages/Open-AI-Design-Agent/packages/design-agent/</p>
      </div>
    </div>
  );
}
