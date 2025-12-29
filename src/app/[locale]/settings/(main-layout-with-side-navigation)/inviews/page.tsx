import InviewTargetProfileList from '@settings/_lib/components/inviews/inviews-target-profile-list';
import {ReactNode, use} from 'react';

const InviewsTargetProfilesPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	return <InviewTargetProfileList searchParams={use(props.searchParams)} />;
};

export default InviewsTargetProfilesPage;
