import {ITranslations} from '../ui/components/models/translation.interface';

//TODO: to be update when translations pushed from backend
export interface IEntity {
	_id: string;
	name: string;
	translations: string;
}

/**
 * `Override` is a utility type that allows you to create a new type by
 * merging an existing type with a set of new properties. It omits
 * any properties from the original type that are being overridden by
 * the new properties, effectively allowing for type-safe overrides.
 *
 * @template Type - The original type that you want to modify.
 * @template NewType - An object type that specifies the properties to
 *                    override or add. Each property in `NewType` is
 *                    optional and must be of a type that matches
 *                    the corresponding property in `Type`.
 *
 *
 **/
export type Override<
	Type,
	NewType extends {[key in keyof Type]?: NewType[key]}
> = Omit<Type, keyof NewType> & NewType;

export interface ITranslationsEntity {
	name: string;
	_id: string;
	translations: ITranslations;
}
