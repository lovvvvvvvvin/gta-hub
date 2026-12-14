import { useCallback, useState } from 'react'

function readStoredValue(key, fallback, validate) {
  try {
    const rawValue = window.localStorage.getItem(key)
    if (rawValue === null) return { value: fallback, error: null }

    const parsedValue = JSON.parse(rawValue)
    if (!validate(parsedValue)) {
      throw new TypeError('Сохранённые данные имеют неверный формат.')
    }

    return { value: parsedValue, error: null }
  } catch (error) {
    console.error(`Не удалось прочитать данные LocalStorage («${key}»).`, error)
    return {
      value: fallback,
      error: 'Сохранённые данные повреждены или недоступны. Используются пустые данные.',
    }
  }
}

function useLocalStorageState(key, fallback, validate) {
  const [initialState] = useState(() => readStoredValue(key, fallback, validate))
  const [value, setValue] = useState(initialState.value)
  const [error, setError] = useState(initialState.error)

  const updateValue = useCallback(
    (nextValue) => {
      const resolvedValue =
        typeof nextValue === 'function' ? nextValue(value) : nextValue
      setValue(resolvedValue)

      try {
        window.localStorage.setItem(key, JSON.stringify(resolvedValue))
        setError(null)
      } catch (storageError) {
        console.error(`Не удалось сохранить данные LocalStorage («${key}»).`, storageError)
        setError('Не удалось сохранить изменения. Проверьте настройки хранилища браузера.')
      }
    },
    [key, value],
  )

  return [value, updateValue, error]
}

export default useLocalStorageState
