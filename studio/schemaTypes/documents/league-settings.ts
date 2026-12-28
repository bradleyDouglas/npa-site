import {defineField, defineType} from 'sanity'
import {ControlsIcon} from '@sanity/icons/Controls'

export const leagueSettings = defineType({
  name: 'leagueSettings',
  title: 'League settings',
  type: 'document',
  icon: ControlsIcon,
  fields: [
    defineField({
      name: 'seasonPhase',
      type: 'string',
      title: 'Season phase',
      options: {
        list: [
          {title: 'Preseason', value: 'preseason'},
          {title: 'Season', value: 'season'},
        ],
        layout: 'radio',
      },
      initialValue: 'preseason',
      description: 'Do not switch to Season until sample standings are gone and the app feed is connected.',
    }),
    defineField({
      name: 'seasonStart',
      type: 'date',
      title: 'Season start',
    }),
    defineField({
      name: 'registrationClose',
      type: 'date',
      title: 'Registration close',
    }),
    defineField({
      name: 'showTournamentPoints',
      type: 'boolean',
      title: 'Show tournament points',
      initialValue: true,
    }),
    defineField({
      name: 'membershipFee',
      type: 'number',
      title: 'Membership fee',
    }),
    defineField({
      name: 'leagueFee',
      type: 'number',
      title: 'League fee per team',
    }),
    defineField({
      name: 'sectionalsFee',
      type: 'number',
      title: 'Sectionals fee',
    }),
    defineField({
      name: 'stateFee',
      type: 'number',
      title: 'State fee',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'League settings'}
    },
  },
})
