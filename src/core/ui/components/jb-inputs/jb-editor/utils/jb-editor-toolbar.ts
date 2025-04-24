import {jbFetch} from '@core/utils/http/jb-fetch';
import {API_LINKS} from '@core/ui/components/jb-inputs/jb-file-input/constants/api';
import {getStreamableFileUrl} from '@core/utils/files';
import {InitOptions} from '@tinymce/tinymce-react/lib/cjs/main/ts/components/Editor';
import {LANGUAGES as LANGUAGES_TYPE} from '@core/models/core.type';
import {LANGUAGES} from '@core/constants/general';
import {IFileUploadResponse} from '@/core/ui/components/jb-inputs/jb-file-input/models/use-file-upload.interface';

export const getInit = ({
	locale,
	disabled = false
}: {
	locale: LANGUAGES_TYPE;
	disabled?: boolean;
}): InitOptions => {
	return {
		editable_root: !disabled,
		branding: false,
		valid_children: '+body[style]',
		height: 500,
		directionality: 'ltr',
		...(locale === LANGUAGES.ar.abbreviation.toUpperCase() && {
			language: 'ar_SA'
		}),
		document_base_url: process.env.NEXT_PUBLIC_FRONTEND_ENV,
		relative_urls: false,
		remove_script_host: false,
		images_upload_handler: async (blobInfo) => {
			const formData = new FormData();
			formData.append('file', blobInfo.blob());
			formData.append('category', 'picture');

			try {
				const {_id} = await jbFetch<IFileUploadResponse>(
					`${API_LINKS.FILE_UPLOAD}`,
					{
						method: 'POST',
						payload: formData,
						isFormData: true
					}
				);

				return getStreamableFileUrl({id: _id});
			} catch {
				return 'failed';
			}
		},
		menubar: false,
		elementpath: false,
		init_instance_callback: (editor) => {
			editor.execCommand('FontSize', false, '10pt');
		},
		plugins: ['table', 'wordcount', 'link', 'lists', 'preview'],
		toolbar:
			'preview | undo redo | styles fontsize  ' +
			'bold italic backcolor forecolor  | alignleft aligncenter ' +
			'alignright alignjustify | bullist numlist outdent indent | link | blockquote  | ' +
			' table tabledelete tableprops tablerowprops tablecellprops tableinsertrowbefore tableinsertrowafter tabledeleterow  tableinsertcolbefore tableinsertcolafter tabledeletecol'
	};
};
