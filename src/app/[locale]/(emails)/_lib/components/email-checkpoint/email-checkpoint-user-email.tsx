'use client';

import {ReactNode} from 'react';

const EmailCheckPointUserEmail = (): ReactNode => {
	return localStorage.getItem('resetEmail');
};
export default EmailCheckPointUserEmail;
