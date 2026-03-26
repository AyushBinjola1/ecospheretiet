import { useState, useEffect } from 'react';

export function usePledgeCount() {
  const [count, setCount] = useState(1247);
  const [userPledges, setUserPledges] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('ecosphere_pledges') || '[]');
    setUserPledges(stored);
    setCount(1247 + stored.length);
  }, []);

  const addPledge = (id) => {
    if (userPledges.includes(id)) return false;
    
    const newPledges = [...userPledges, id];
    setUserPledges(newPledges);
    localStorage.setItem('ecosphere_pledges', JSON.stringify(newPledges));
    setCount(prev => prev + 1);
    
    return true;
  };

  return { count, userPledges, addPledge };
}
