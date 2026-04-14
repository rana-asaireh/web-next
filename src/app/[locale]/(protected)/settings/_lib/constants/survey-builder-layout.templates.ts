import {ITranslateFunction} from '@bloovo/web-core/models';

export const getSurveyBuilderLayoutVariables = ({
	companyName,
	logoUrl,
	themeStyleTag,
	t
}: {
	companyName: string;
	logoUrl: string;
	themeStyleTag: string;
	t: ITranslateFunction;
}): {logo: string; company_name: string; content: string} => ({
	logo: `<img src="${logoUrl}" alt="logo" style="width: 100px; height: 60px;"/>`,
	company_name: `<span>${companyName}</span>`,
	content: `
			${themeStyleTag}
			<div class="standard-evaluation-form" style="display: flex; flex-direction: column; gap: 1rem;">
				<p style="text-align: center; font-size: 24px; font-weight: 500; margin: 1rem 0;">
					${t('rating_scale')}
				</p>
				<div style="display: flex; flex-direction: column; gap: 1rem;">
					<p style="font-size: 1.125rem; font-weight: 500;">
						${t('general_comments_justification')}
					</p>
					<textarea disabled style="min-height: 125px; padding: 0.5rem; border: 1px solid #ced4da; border-radius: 4px; font-family: inherit; resize: vertical;"></textarea>
				</div>
			</div>
		`
});
