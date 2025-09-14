'use client';

import React, {ReactNode, useEffect} from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AosContainer = ({children}: {children: ReactNode}): ReactNode => {
	useEffect(() => {
		AOS.init({
			offset: 120,
			delay: 0,
			duration: 400,
			easing: 'ease',
			once: false,
			mirror: false,
			anchorPlacement: 'top-bottom'
		});
	}, []);

	return <>{children}</>;
};

export default AosContainer;
