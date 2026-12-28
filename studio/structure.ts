import type {StructureResolver} from 'sanity/structure'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {ComposeIcon} from '@sanity/icons/Compose'
import {ControlsIcon} from '@sanity/icons/Controls'
import {DocumentIcon} from '@sanity/icons/Document'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {HomeIcon} from '@sanity/icons/Home'
import {MarkerIcon} from '@sanity/icons/Marker'
import {MenuIcon} from '@sanity/icons/Menu'
import {PinIcon} from '@sanity/icons/Pin'
import {BlockContentIcon} from '@sanity/icons/BlockContent'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Site').child(
        S.list()
          .title('Site')
          .items([
            S.listItem().singleton('homePage').title('Home').icon(HomeIcon),
            S.documentTypeListItem('page').title('Pages').icon(DocumentIcon),
            S.documentTypeListItem('legalPage').title('Legal pages').icon(ComposeIcon),
          ]),
      ),
      S.listItem().title('League').child(
        S.list()
          .title('League')
          .items([
            S.documentTypeListItem('faq').title('FAQs').icon(HelpCircleIcon),
            S.documentTypeListItem('tournament').title('Tournaments').icon(CalendarIcon),
            S.documentTypeListItem('district').title('Districts').icon(MarkerIcon),
            S.documentTypeListItem('hostClub').title('Host clubs').icon(PinIcon),
          ]),
      ),
      S.divider(),
      S.listItem().title('Settings').child(
        S.list()
          .title('Settings')
          .items([
            S.listItem().singleton('siteSettings').title('Site settings').icon(CogIcon),
            S.listItem().singleton('navigation').title('Navigation').icon(MenuIcon),
            S.listItem().singleton('footer').title('Footer').icon(BlockContentIcon),
            S.listItem().singleton('leagueSettings').title('League settings').icon(ControlsIcon),
          ]),
      ),
    ])
