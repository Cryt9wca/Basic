import s from './CategoriesPage.module.css'
import Breadcrumbs from '../../components/Breadcrumbs'
import CategoryList from '../../components/CategoryList'
export default function CategoriesPage() {
  return (
    <div className={'container ' + s.page}>
      <Breadcrumbs items={[['Categories']]} />
      <h1>Categories</h1>
      <CategoryList />
    </div>
  )
}
