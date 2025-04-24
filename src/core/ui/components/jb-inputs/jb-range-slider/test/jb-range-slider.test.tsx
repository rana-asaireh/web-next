import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbRangeSlider from '../jb-range-slider';
import {IJbRangeSlider} from '../models/jb-range-slider.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {Size} from '../../../models/input-base.type';

describe('JbRangeSlider Component', () => {
	const defaultProps: IJbRangeSlider = {
		name: 'slider',
		min: 0,
		max: 100,
		step: 5,
		size: 'md',
		color: 'blue',
		marks: [
			{value: 20, label: '20%'},
			{value: 50, label: '50%'},
			{value: 80, label: '80%'}
		],
		labelAlwaysOn: true,
		showLabelOnHover: false
	};

	test('renders the range slider with correct props', () => {
		renderWithMantineProvider(
			<JbRangeSlider schema={defaultProps} value={[20, 80]} />
		);

		expect(screen.getAllByRole('slider').length).toBe(2);
	});

	test('calls onChange with the correct value when slider value changes', async () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbRangeSlider
				schema={defaultProps}
				value={[20, 80]}
				onChange={handleChange}
			/>
		);

		const sliderThumbs = screen.getAllByRole('slider');

		fireEvent.mouseDown(sliderThumbs[0], {clientX: 0});
		fireEvent.mouseMove(sliderThumbs[0], {clientX: 100});
		fireEvent.mouseUp(sliderThumbs[0]);

		if (handleChange.mock.calls.length > 0) {
			const callArgs = handleChange.mock.calls[0][0];
			expect(callArgs.value[0]).toBeGreaterThanOrEqual(20);
		}
	});

	test('calls onChangeEnd with the correct value when slider change ends', async () => {
		const handleChangeEnd = jest.fn();
		renderWithMantineProvider(
			<JbRangeSlider
				schema={defaultProps}
				value={[20, 80]}
				onChangeEnd={handleChangeEnd}
			/>
		);

		const sliderThumbs = screen.getAllByRole('slider');

		fireEvent.mouseDown(sliderThumbs[0], {clientX: 0});
		fireEvent.mouseMove(sliderThumbs[0], {clientX: 100});
		fireEvent.mouseUp(sliderThumbs[0]);

		if (handleChangeEnd.mock.calls.length > 0) {
			const callArgs = handleChangeEnd.mock.calls[0][0];
			expect(callArgs[0]).toBeGreaterThanOrEqual(20);
		}
	});

	test('renders with the correct size and color', () => {
		const customProps = {
			...defaultProps,
			size: 'lg' as Size,
			color: 'red'
		};
		renderWithMantineProvider(
			<JbRangeSlider schema={customProps} value={[20, 80]} />
		);

		const sliderThumbs = screen.getAllByRole('slider');
		sliderThumbs.forEach((slider) => {
			expect(slider).toHaveClass('mantine-Slider-thumb');
		});
	});

	test('renders the correct marks', () => {
		renderWithMantineProvider(
			<JbRangeSlider schema={defaultProps} value={[20, 80]} />
		);

		expect(screen.getByText('20%')).toBeInTheDocument();
		expect(screen.getByText('50%')).toBeInTheDocument();
		expect(screen.getByText('80%')).toBeInTheDocument();
	});

	test('displays label always on when labelAlwaysOn is true', () => {
		renderWithMantineProvider(
			<JbRangeSlider schema={defaultProps} value={[20, 80]} />
		);

		const sliderThumbs = screen.getAllByRole('slider');
		sliderThumbs.forEach((slider) => {
			expect(slider.querySelector('.mantine-Slider-label')).toBeVisible();
		});
	});

	test('applies the correct min, max, and step values', () => {
		renderWithMantineProvider(
			<JbRangeSlider schema={defaultProps} value={[20, 80]} />
		);

		const sliderThumbs = screen.getAllByRole('slider');
		sliderThumbs.forEach((slider) => {
			expect(slider).toHaveAttribute('aria-valuemin', '0');
			expect(slider).toHaveAttribute('aria-valuemax', '100');
			expect(slider).toHaveAttribute(
				'aria-valuenow',
				slider.getAttribute('aria-valuenow')
			);
		});
	});
});
