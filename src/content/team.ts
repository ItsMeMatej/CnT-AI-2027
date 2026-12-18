/**
 * Team members shown on the About page. Empty = the section is hidden.
 * Add real people only, with their agreement. Photos go in /public/team/.
 *
 * Example:
 *   { name: 'Full Name', role: 'Founder', bio: 'One or two sentences.', photo: '/team/name.webp' }
 */
export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
}

export const team: TeamMember[] = [];
