'use client';

import React, {useState} from 'react';
import {Box, Flex} from '@mantine/core';
import {getRegisterCards} from '@auth/_lib/components/signup/signup-form-cards';
import {useTranslations} from 'next-intl';
import SignupCard from './signup-card';

const SignupCards = (): React.ReactNode => {
	const t = useTranslations('auth');
	const [selectedCard, setSelectedCard] = useState<number>(0);
	const cards = getRegisterCards({t});

	return (
		<Flex
			justify="center"
			align="center"
			direction={{xs: 'row'}}
			gap={{xs: 'md', sm: 'xl'}}
		>
			{cards.map(({icon, title}, index: number) => (
				<Box key={index}>
					<SignupCard
						icon={icon}
						title={title}
						isSelected={selectedCard === index}
						onClick={() => setSelectedCard(index)}
					/>
				</Box>
			))}
		</Flex>
	);
};

export default SignupCards;
