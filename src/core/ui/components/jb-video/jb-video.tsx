import {ReactNode} from 'react';
import {IJbVideo} from '@core/ui/components/jb-video/models/jb-video.interface';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';

const JbVideo = ({
	url,
	label,
	withRadius = true,
	maxHeight = 'auto',
	t
}: IJbVideo): ReactNode => {
	return (
		<>
			{url ? (
				<video
					width="100%"
					style={{
						borderRadius: withRadius ? '8px' : '0px',
						maxHeight
					}}
					controls
					playsInline
					preload="metadata"
					aria-label={label}
				>
					<source src={url} type="video/mp4" />
					{t('video_support_error')}
				</video>
			) : (
				<JbNoResult label={t('no_available_data')} />
			)}
		</>
	);
};
export default JbVideo;
