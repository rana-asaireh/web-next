import React, {ReactNode, use} from 'react';
import TopKeywordsSearchWrapper from '@dashboard/_lib/components/top-keywords-search-wrapper/top-keywords-search-wrapper';

const AdminTopKeywordsSearchPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);

	return <TopKeywordsSearchWrapper searchParams={searchParams} />;
};

export default AdminTopKeywordsSearchPage;
