import React from 'react';
import ForgetPasswordForm from '@auth/_lib/components/forget-password/forget-password-form';

const ForgetPasswordPage: React.FC = () => {
	return <ForgetPasswordForm emailType="resetPassword" />;
};

export default ForgetPasswordPage;
