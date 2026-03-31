import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';

// The user dragged exactly one stage. It's the one that jumped
// the farthest between its old position and its new position.
export const findDraggedStage = (
	stagesAfterDrag: IApplicationStage[],
	stagesBeforeDrag: IApplicationStage[]
): {stage: IApplicationStage; newIndex: number} | null => {
	// Build a lookup: stage _id -> its position before the drag happened
	// e.g. if stagesBeforeDrag = [StageA, StageB, StageC]
	// then positionBeforeDrag = Map { "stageA_id" => 0, "stageB_id" => 1, "stageC_id" => 2 }
	const positionBeforeDrag = new Map(stagesBeforeDrag.map((stage, position) => [stage._id, position]));

	// We'll track which stage moved the farthest
	let draggedStage: IApplicationStage | undefined;
	let draggedToIndex = -1;
	let largestMove = 0;

	// Walk through the new order and compare each stage's new position vs old position
	for (let newPosition = 0; newPosition < stagesAfterDrag.length; newPosition++) {
		const stage = stagesAfterDrag[newPosition];

		// Where was this stage before the drag? (fallback to same position if not found)
		const oldPosition = positionBeforeDrag.get(stage._id) ?? newPosition;

		// How many positions did it jump? (absolute value because it can move up or down)
		const distanceMoved = Math.abs(newPosition - oldPosition);

		// The stage with the biggest jump is the one the user actually dragged
		// (neighbors only shift by 1, the dragged item jumps over all of them)
		if (distanceMoved > largestMove) {
			largestMove = distanceMoved;
			draggedStage = stage;
			draggedToIndex = newPosition;
		}
	}

	// No stage changed position
	if (!draggedStage || largestMove === 0) return null;

	return {stage: draggedStage, newIndex: draggedToIndex};
};

// Fixed stages live at the edges (e.g. "New Application" at start, "Hired" at end).
// A non-fixed stage can't be dropped between two fixed ones.
export const isDroppedOnFixedStagesZone = (stages: IApplicationStage[], droppedAtIndex: number): boolean => {
	const previousStage = stages[droppedAtIndex - 1];
	const nextStage = stages[droppedAtIndex + 1];

	// Sandwiched between two fixed stages
	if (previousStage?.fixed && nextStage?.fixed) return true;
	// Dropped at the very start, before a leading fixed stage
	if (droppedAtIndex === 0 && nextStage?.fixed) return true;
	// Dropped at the very end, after a trailing fixed stage
	if (droppedAtIndex === stages.length - 1 && previousStage?.fixed) return true;

	return false;
};
