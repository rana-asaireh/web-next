'use client';

import PublicJobItem from './public-job-item';
import {IPublicJobs} from '@jobs/_lib/models/landing-job-item.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useLocale} from 'next-intl';
import React from 'react';
import {useRef} from 'react';
import Autoplay from 'embla-carousel-autoplay';
import {Carousel, CarouselSlide} from '@mantine/carousel';
import classes from './styles/public-jobs-list.module.css';
import {Box, Skeleton} from '@mantine/core';
import {CAROUSEL_AUTOPLAY_DELAY} from '@jobs/_lib/constants/constants';
import {usePublicJobsList} from '@jobs/_lib/components/public-jobs-list/hooks/use-public-jobs-list';
import {publicJobItem} from '@jobs/_lib/utils/public-job-item';
import {SCREEN_BREAK_POINTS} from '@bloovo/web-core/theme';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const PublicJobsList = (): React.ReactNode => {
	const locale = useLocale();
	const autoplay = useRef(Autoplay({delay: CAROUSEL_AUTOPLAY_DELAY}));
	const {slidesToScroll} = usePublicJobsList();
	const {data, isLoading} = useKbFetch<IPublicJobs>({
		url: `${JOBS_API_LINKS.JOB_POST_PUBLISHED}?limit=12`
	});
	const publicJobItems = publicJobItem({
		publicJobItems: data?.docs,
		locale: locale as LanguagesAbbreviations
	});

	return (
		<Box pb="lg">
			<Carousel
				classNames={{
					controls: classes.controls,
					control: classes.control,
					indicators: classes.indicators,
					indicator: classes.indicator
				}}
				withIndicators
				emblaOptions={{
					loop: true,
					slidesToScroll,
					align: 'start'
				}}
				mx="xxl"
				draggable={false}
				my="xl"
				slideGap="md"
				controlSize={40}
				controlsOffset={0}
				plugins={[autoplay.current]}
				onMouseEnter={autoplay.current.stop}
				onMouseLeave={autoplay.current.reset}
				slideSize={{sm: '50%', md: '33%'}}
			>
				{isLoading
					? Array.from({length: 3}).map((_, index) => (
						<CarouselSlide key={index}>
							<Skeleton mb="xs" w="100%" h="200px" />
						</CarouselSlide>
					))
					: publicJobItems?.map((publicJobItem) => (
						<CarouselSlide key={publicJobItem._id}>
							<KbListPrimaryCard schema={{shadow: 'null'}}>
								<PublicJobItem
									publicJobItem={publicJobItem}
									breakPointLineClampCompanyName={
										SCREEN_BREAK_POINTS.sm
									}
									withTooltip={false}
								/>
							</KbListPrimaryCard>
						</CarouselSlide>
					))}
			</Carousel>
		</Box>
	);
};

export default PublicJobsList;
