import React from 'react';
import {KbCounter as BaseKbCounter, IKbCounterProps} from '@bloovo/web-core/ui';

const KbCounter: React.FC<IKbCounterProps> = ({labelSchema = {fw: 'bold', c: 'black'}, ...props}) => (
	<BaseKbCounter labelSchema={labelSchema} {...props} />
);

export default KbCounter;
