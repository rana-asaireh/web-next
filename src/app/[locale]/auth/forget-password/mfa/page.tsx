import React from 'react';
import ForgetPasswordForm from '@auth/_lib/components/forget-password/forget-password-form';

const ForgetPasswordMFAPage: React.FC = () => {
	return <ForgetPasswordForm emailType="resetMFA" />;
};

export default ForgetPasswordMFAPage;
