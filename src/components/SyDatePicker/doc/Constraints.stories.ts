import mainMeta, * as MainStories from './SyDatePicker.stories'

const meta = {
	...mainMeta,
	title: 'Labs/SyDatePicker/Constraints',
}

export default meta

export const CustomDisplayedYears = {
	...MainStories.CustomDisplayedYears,
	tags: [],
}

export const DisabledWeekends = {
	...MainStories.DisabledWeekends,
	tags: [],
}

export const DisabledPublicHolidays = {
	...MainStories.DisabledPublicHolidays,
	tags: [],
}
