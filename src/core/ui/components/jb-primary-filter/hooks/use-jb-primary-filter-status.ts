import {useState} from 'react';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';

const useJbPrimaryFilterStatus = ({
	filtersSchema
}: {
	filtersSchema: IJbPrimaryFiltersSchema[];
}): {
	openedFilterSections: string[];
	handleAccordionChange: (value: string[]) => void;
} => {
	const defaultFilterSectionsOpened = filtersSchema?.map((section) => {
		return section?.name;
	});
	const [openedFilterSections, setOpenedFilterSections] = useState<string[]>(
		defaultFilterSectionsOpened || []
	);

	const handleAccordionChange = (value: string[]): void => {
		setOpenedFilterSections(value);
	};

	return {
		openedFilterSections,
		handleAccordionChange
	};
};

export default useJbPrimaryFilterStatus;
