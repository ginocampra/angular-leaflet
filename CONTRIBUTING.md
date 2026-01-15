````markdown
# 🤝 Contributing Guide

Thank you for your interest in contributing to Angular Leaflet! This document provides guidelines and instructions for contributions.

## 📋 Code of Conduct

Please be respectful to other contributors. We want to maintain a welcoming environment for everyone.

## 🚀 Getting Started

### 1. Fork the Repository
```bash
# On GitHub, click "Fork"
```

### 2. Clone Your Fork
```bash
git clone https://github.com/seu-usuario/angular-leaflet.git
cd angular-leaflet
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Create a Branch
```bash
# For features
git checkout -b feature/YourNewFeature

# For bugs
git checkout -b bugfix/FixingSomeBug
```

## 💻 Development

### Build the Project
```bash
npm run build         # Single build
npm run build:watch   # Watch mode
```

### Run Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

## 📝 Code Standards

### TypeScript
- Use explicit types
- Follow strict mode
- Add JSDoc comments for public functions

```typescript
/**
 * Calculates distance between two points
 * @param pos1 First position
 * @param pos2 Second position
 * @returns Distance in meters
 */
export function calculateDistance(pos1: Position, pos2: Position): number {
  // implementation
}
```

### Commits
Follow Conventional Commits pattern:

```
type(scope): subject

body

footer
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Formatting, missing semicolons, etc
- `refactor:` Code refactoring without functional changes
- `perf:` Performance improvements
- `test:` Test addition or updates
- `chore:` Build tools, deps, etc

**Examples:**
```
feat(markers): add draggable markers support

Allows markers to be dragged on the map to change their position.
Added new draggable property to Marker interface.

Closes #123
```

```
fix(service): prevent memory leak in destroy method

Properly remove event listeners when map is destroyed.
```

## 🐛 Reporting Bugs

When reporting bugs, include:

1. **Problem Description**: What did you expect vs what happened?
2. **Reproduction Steps**: Minimal code to reproduce
3. **Version**: Node, Angular, Leaflet, etc
4. **Environment**: OS, browser, etc

**Example:**
```markdown
## Description
When I add a marker programmatically after the map is ready,
it doesn't appear on the map.

## Reproduction Steps
1. Create a map
2. Wait for mapReady
3. Call addMarker()

## Minimal Code
```typescript
ngAfterViewInit() {
  this.mapComponent.addMarker({
    position: { lat: -23.5505, lng: -46.6333 }
  });
}
```

## Version
- Angular: 21.1.0
- Leaflet: 1.9.4
- Node: 14.21.3
```

## ✨ Suggest Improvements

To suggest improvements:

1. Use the "Enhancement" issue template
2. Describe the use case
3. Explain why it would be useful
4. If possible, suggest an implementation

## 🔍 Pull Request Process

1. **Before Starting**
   - Check if there's a similar PR already open
   - Discuss major changes in an issue first

2. **Development**
   - Follow code standards
   - Add tests if possible
   - Keep commits organized

3. **Submitting PR**
   - Give a descriptive title
   - Describe changes in detail
   - Reference related issues with `Fixes #123`
   - Make sure build passes

4. **Review**
   - Respond to reviewer comments
   - Make requested changes
   - Force push to update PR

5. **Merge**
   - A maintainer will merge after approval
   - Branches will be deleted automatically

## 📚 Contribution Structure

### Adding a Feature

1. **Update types** in `src/lib/types.ts`
2. **Implement in service** in `src/lib/leaflet-map.service.ts`
3. **Expose in component** in `src/lib/leaflet-map.component.ts`
4. **Add example** in `example/`
5. **Document** in `README.md` or `API_REFERENCE.md`
6. **Test** manually

### Fixing a Bug

1. **Create a test** that reproduces the bug
2. **Implement the fix**
3. **Verify** the test passes
4. **Update** documentation if needed

## 📖 Documentation

- **README.md**: Main documentation and basic usage
- **API_REFERENCE.md**: Complete API reference
- **QUICKSTART.md**: Quick start guide
- **STRUCTURE.md**: Project structure

Update appropriate documentation when adding features.

## 🧪 Testing

Although the project currently has no automated tests, any contribution
should be manually tested:

1. Build without errors: `npm run build`
2. Lint passes: `npm run lint`
3. Component works: Manual testing

Automated tests are a TODO for future contributions!

## 🎯 Welcome Contribution Areas

- **Documentation**: Improvements, examples, translations
- **Features**: Suggested new functionalities
- **Bugs**: Fixes for reported issues
- **Performance**: Optimizations
- **Tests**: Test coverage
- **Examples**: New use cases

## 📞 Questions?

- Open a [Discussion](https://github.com/seu-usuario/angular-leaflet/discussions)
- Ask in an [Issue](https://github.com/seu-usuario/angular-leaflet/issues)

## 🙏 Thank You!

Thank you for contributing to make Angular Leaflet even better!

---

## PR Checklist

- [ ] Code follows style guide
- [ ] Documentation was updated
- [ ] No functionality was broken
- [ ] Build passes (`npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] Commit messages follow pattern
- [ ] PR has clear description of changes
- [ ] Related issues are referenced

---

**Happy Coding! 🚀**

````
