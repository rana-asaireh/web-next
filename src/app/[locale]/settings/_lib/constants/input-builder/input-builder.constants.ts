export enum InputBuilderTypes {
	TEXT_INPUT = 'text_input',
	FREE_TEXT = 'free_text',
	MULTIPLE_CHOICES = 'multiple_choices',
	SINGLE_CHOICES = 'single_choices',
	DROPDOWN_VALUES = 'dropdown_values',
	DROPDOWN_LIST = 'dropdown_list',
	UPLOAD = 'upload',
	DATE = 'date',
	PHONE = 'phone',
	TIME_PICKER = 'timePicker',
	EDITOR = 'editor'
}

export const INPUT_BUILDER_FILE_TYPES: Record<string, string> = {
	Xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	Xls: 'application/vnd.ms-excel',
	Pdf: 'application/pdf',
	Docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	Doc: 'application/msword',
	Images: 'image/*',
	Videos: 'video/*'
};
