'use client';

import JbListPrimaryCard from '@/core/ui/components/jb-list-primary-card/jb-list-primary-card';
import PublicJobItem from './public-job-item';
import {IPublicJobs} from '@jobs/_lib/models/landing-job-item.interface';
import useJbFetch from '@hooks/use-jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useLocale} from 'next-intl';
import {LanguagesAbbreviations} from '@core/models/translation.interface';
import React from 'react';
import {useRef} from 'react';
import Autoplay from 'embla-carousel-autoplay';
import {Carousel, CarouselSlide} from '@mantine/carousel';
import classes from './styles/public-jobs-list.module.css';
import {Box, Skeleton} from '@mantine/core';
import {CAROUSEL_AUTOPLAY_DELAY} from '@jobs/_lib/constants/constants';
import {usePublicJobsList} from '@jobs/_lib/components/public-jobs-list/hooks/use-public-jobs-list';
import {publicJobItem} from '@jobs/_lib/utils/public-job-item';
import {SCREEN_BREAK_POINTS} from '@core/ui/theme/constants';

const PublicJobsList = (): React.ReactNode => {
	const locale = useLocale();
	const autoplay = useRef(Autoplay({delay: CAROUSEL_AUTOPLAY_DELAY}));
	const {slidesToScroll} = usePublicJobsList();
	const {data, isLoading} = useJbFetch<IPublicJobs>({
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
				loop
				mx="xxl"
				my="xl"
				slideGap="md"
				controlSize={40}
				slidesToScroll={slidesToScroll}
				draggable={false}
				align="start"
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
							<JbListPrimaryCard schema={{shadow: 'null'}}>
								<PublicJobItem
									publicJobItem={publicJobItem}
									breakPointLineClampCompanyName={
										SCREEN_BREAK_POINTS.sm
									}
									withTooltip={false}
								/>
							</JbListPrimaryCard>
						</CarouselSlide>
					))}
			</Carousel>
		</Box>
	);
};

export default PublicJobsList;
