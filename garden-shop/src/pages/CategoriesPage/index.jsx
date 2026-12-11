import s from './CategoriesPage.module.css'
import CategoryList from '../../components/CategoryList'
export default function CategoriesPage() {
  return (
    <div className={'container inner-page ' + s.page}>
      <h1>Categories</h1>
      <CategoryList />
    </div>
  )
}
