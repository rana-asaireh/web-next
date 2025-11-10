import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from './input-builder/input-builder.constants';

export const DEFAULT_QUESTION: IInputBuilderData = {
	type: InputBuilderTypes.TEXT_INPUT
} as IInputBuilderData;
