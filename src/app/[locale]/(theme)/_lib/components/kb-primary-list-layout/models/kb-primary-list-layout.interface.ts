import {IKbDrawerFilterWrapperProps} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/models/kb-drawer-filter-wrapper.interface';
import {ReactNode} from 'react';

export interface IKbPrimaryListLayoutProps {
	children: ReactNode;
	headerRightChildren?: ReactNode;
	filterSchemaProps?: Omit<IKbDrawerFilterWrapperProps, 'searchParamsUrl'>;
}
