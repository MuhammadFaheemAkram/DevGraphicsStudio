import type { LinkedInPost } from '../types/post';

const post05 = {
  title: 'A SMALL\nVIEWMODEL\nPATTERN',
  highlightWord: 'VIEWMODEL',
  subtitle: 'State first. Events second. Side effects last.',
  layout: 'code',
  quote: 'A ViewModel becomes cleaner when it has one job: translate events into state.',
  postNumber: { current: 5, total: 24 },
  layoutData: {
    language: 'kotlin',
    filename: 'ProfileViewModel.kt',
    code: `class ProfileViewModel(
    private val repository: ProfileRepository
) : ViewModel() {
    private val _state = MutableStateFlow(ProfileState())
    val state = _state.asStateFlow()

    fun onRefresh() {
        viewModelScope.launch {
            _state.value = repository.loadProfile()
        }
    }
}`,
    caption: 'The UI does not fetch. It asks. The ViewModel coordinates.',
  },
} satisfies LinkedInPost;

export default post05;
