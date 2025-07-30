'use client';

import React from 'react';
import EmployerProfile from '@users/_lib/components/employer/employer-profile/employer-profile';
import EmployerProfileHead from '@users/_lib/components/employer/employer-profile-head/employer-profile-head';

const Profile: React.FC = () => {
	return (
		<>
			<EmployerProfileHead />
			<EmployerProfile />
		</>
	);
};

export default Profile;
