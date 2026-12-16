import React, { useState } from 'react';
import PartnerLogin from './PartnerLogin';
import PartnerOnboarding from './PartnerOnboarding';
import PartnerDashboard from './PartnerDashboard';

export default function PartnerApp({ onSwitchMode }) {
  const [stage, setStage] = useState('login'); // 'login' | 'onboarding' | 'dashboard'
  const [authData, setAuthData] = useState({ email: 'partner@sarvo.in', category: 'Restaurant' });

  return (
    <div className="app-shell">
      {stage === 'login' && (
        <PartnerLogin
          onSwitchMode={onSwitchMode}
          onLoginSuccess={(data) => {
            setAuthData(data);
            setStage('dashboard');
          }}
          onStartRegister={(data) => {
            setAuthData(data);
            setStage('onboarding');
          }}
        />
      )}

      {stage === 'onboarding' && (
        <PartnerOnboarding
          initialData={authData}
          onBack={() => setStage('login')}
          onCompleteApproval={(category, partner) => {
            setAuthData({ ...authData, category, ...partner });
            setStage('dashboard');
          }}
        />
      )}

      {stage === 'dashboard' && (
        <PartnerDashboard
          category={authData.category}
          partnerInfo={authData}
          onLogout={() => setStage('login')}
          onSwitchMode={onSwitchMode}
        />
      )}
    </div>
  );
}
