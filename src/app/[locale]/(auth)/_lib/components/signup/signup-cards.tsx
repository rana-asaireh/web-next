'use client';

import React from 'react';
import {Flex} from '@mantine/core';
import {getRegisterCards} from '@auth/_lib/components/signup/signup-form-cards';
import {useTranslations} from 'next-intl';
import SignupCard from './signup-card';

const SignupCards = (): React.ReactNode => {
	const t = useTranslations('auth');
	const cards = getRegisterCards({t});

	return (
		<Flex justify="center" align="center" gap={{xs: 'md', sm: 'xl'}}>
			{cards.map(({icon, title, route}, index: number) => (
				<SignupCard
					key={index}
					icon={icon}
					title={title}
					route={route}
				/>
			))}
		</Flex>
	);
};

export default SignupCards;
