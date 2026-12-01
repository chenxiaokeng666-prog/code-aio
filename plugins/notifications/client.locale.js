window.__ModuleLoader__.load({
  id: '@code-aio/code-aio-notifications',
  chunk: 'client.locale.js',
  factory() {
    return { dictionaries: {
      en: {
        'finished.title': 'Code AIO finished the task',
        'finished.body': '{name} is ready.',
        'failed.title': 'Code AIO task failed',
        'failed.body': '{name} stopped with an error.',
        'waiting.title': 'Code AIO needs your input',
        'waiting.body': '{name} is waiting for you.',
        untitled: 'Untitled chat',
        'toast.failed': '{name} stopped with an error.',
        'toast.open': 'Open',
        'settings.title': 'Desktop notifications',
        'settings.description': 'Notify you when Code AIO is in the background or the chat is not open.',
        'settings.finished': 'Task finished',
        'settings.failed': 'Task failed',
        'settings.waiting': 'Waiting for you',
        'settings.waitingDescription': 'Approvals, plan reviews and questions.',
        'settings.error': 'The setting could not be saved.',
      },
    } }
  },
})
