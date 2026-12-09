import { GithubIcon, GitlabIcon, LinkedinIcon } from '../icons/SocialIcons';
import { profile } from '../data/profile';

export default function SocialLinks() {
  const links = [
    { id: 'linkedin', label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedinIcon },
    { id: 'github', label: 'GitHub', href: profile.socials.github, Icon: GithubIcon },
    { id: 'gitlab', label: 'GitLab', href: profile.socials.gitlab, Icon: GitlabIcon },
  ];

  return (
    <div className="flex items-center gap-4 pt-3 text-slate-400">
      {links.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
        >
          <Icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}