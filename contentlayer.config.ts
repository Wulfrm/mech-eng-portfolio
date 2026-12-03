import { defineDocumentType, makeSource } from 'contentlayer/source-files'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

const Project = defineDocumentType(() => ({
  name: 'Project',
  filePathPattern: `projects/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: true },
    description: { type: 'string', required: true },
    date: { type: 'date', required: true },
    updated: { type: 'date', required: false },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    category: { type: 'string', required: true, options: ['mechanical', 'mechatronics', 'research', 'design', 'manufacturing'] },
    featured: { type: 'boolean', default: false },
    thumbnail: { type: 'string', required: false },
    images: { type: 'list', of: { type: 'string' }, required: false },
    skills: { type: 'list', of: { type: 'string' }, required: true },
    tools: { type: 'list', of: { type: 'string' }, required: false },
    duration: { type: 'string', required: false },
    teamSize: { type: 'number', required: false },
    role: { type: 'string', required: false },
    github: { type: 'string', required: false },
    demo: { type: 'string', required: false },
    report: { type: 'string', required: false },
    highlight: { type: 'string', required: false },
    challenge: { type: 'string', required: false },
    solution: { type: 'string', required: false },
    learnings: { type: 'list', of: { type: 'string' }, required: false },
    specs: { type: 'json', required: false },
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace('projects/', '') },
    year: { type: 'string', resolve: (doc) => new Date(doc.date).getFullYear().toString() },
  },
}))

const Skill = defineDocumentType(() => ({
  name: 'Skill',
  filePathPattern: `skills/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    category: { type: 'string', required: true, options: ['cad', 'analysis', 'programming', 'manufacturing', 'management', 'certification'] },
    proficiency: { type: 'number', required: true, description: '1-5 scale' },
    years: { type: 'number', required: false },
    description: { type: 'string', required: false },
    icon: { type: 'string', required: false },
    certifications: { type: 'list', of: { type: 'string' }, required: false },
    projects: { type: 'list', of: { type: 'string' }, required: false },
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace('skills/', '') },
  },
}))

const Experience = defineDocumentType(() => ({
  name: 'Experience',
  filePathPattern: `experience/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    company: { type: 'string', required: true },
    role: { type: 'string', required: true },
    location: { type: 'string', required: false },
    type: { type: 'string', required: true, options: ['internship', 'co-op', 'research', 'part-time', 'full-time', 'volunteer'] },
    startDate: { type: 'date', required: true },
    endDate: { type: 'date', required: false },
    current: { type: 'boolean', default: false },
    description: { type: 'string', required: true },
    highlights: { type: 'list', of: { type: 'string' }, required: false },
    skills: { type: 'list', of: { type: 'string' }, required: false },
    logo: { type: 'string', required: false },
    website: { type: 'string', required: false },
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace('experience/', '') },
    duration: { type: 'string', resolve: (doc) => {
      const start = new Date(doc.startDate)
      const end = doc.current ? new Date() : new Date(doc.endDate)
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
      const years = Math.floor(months / 12)
      const remainingMonths = months % 12
      if (years > 0) return `${years} yr${years > 1 ? 's' : ''}${remainingMonths > 0 ? ` ${remainingMonths} mo` : ''}`
      return `${months} mo`
    }},
  },
}))

const Education = defineDocumentType(() => ({
  name: 'Education',
  filePathPattern: `education/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    institution: { type: 'string', required: true },
    degree: { type: 'string', required: true },
    field: { type: 'string', required: true },
    location: { type: 'string', required: false },
    startDate: { type: 'date', required: true },
    endDate: { type: 'date', required: false },
    current: { type: 'boolean', default: false },
    description: { type: 'string', required: false },
    highlights: { type: 'list', of: { type: 'string' }, required: false },
    gpa: { type: 'string', required: false },
    logo: { type: 'string', required: false },
    website: { type: 'string', required: false },
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace('education/', '') },
  },
}))

const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `posts/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    description: { type: 'string', required: true },
    date: { type: 'date', required: true },
    updated: { type: 'date', required: false },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    category: { type: 'string', required: true, options: ['project-log', 'tutorial', 'analysis', 'career', 'opinion'] },
    featured: { type: 'boolean', default: false },
    thumbnail: { type: 'string', required: false },
    readTime: { type: 'number', required: false },
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace('posts/', '') },
    year: { type: 'string', resolve: (doc) => new Date(doc.date).getFullYear().toString() },
  },
}))

export default makeSource({
  contentDirPath: './content',
  documentTypes: [Project, Skill, Experience, Education, Post],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, { theme: 'github-dark', keepBackground: true }],
    ],
  },
})