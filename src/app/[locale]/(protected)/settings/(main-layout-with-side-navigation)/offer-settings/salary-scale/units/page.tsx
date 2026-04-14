import React, {ReactNode} from 'react';
import {SalaryScaleUnitsList} from '@settings/_lib/components/offer-settings/salary-scale-units/salary-scale-units-list';

/**
 * SalaryScaleUnits page component.
 * Renders the salary scale units management interface with level-based filtering,
 * CRUD operations, and modal for create/edit functionality.
 *
 * @returns {ReactNode} The rendered page component.
 */
const SalaryScaleUnits = (): ReactNode => {
	return <SalaryScaleUnitsList />;
};

export default SalaryScaleUnits;
