import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, removeProduct, saveProduct } from '../features/products/productsSlice'
import { StockBadge } from '../components/ProductCard'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../lib/format'
import { AlertIcon, ImageIcon, PackageIcon, PlusIcon, TrashIcon, XIcon } from '../components/icons'

const emptyProduct = { name: '', description: '', price: '', category: '', imageUrl: '', stock: 0 }

const inputClass =
  'mt-1.5 w-full rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm text-sand-900 placeholder:text-sand-400 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100'

export default function ManageProducts() {
  const dispatch = useDispatch()
  const { items, loading, saving, error } = useSelector((state) => state.products)
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyProduct)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const edit = (product) => {
    setEditing(product._id)
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      category: product.category || '',
      imageUrl: product.imageUrl || '',
      stock: product.stock ?? 0,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancel = () => {
    setEditing(null)
    setForm(emptyProduct)
  }

  const submit = async (event) => {
    event.preventDefault()
    const wasEditing = Boolean(editing)
    const result = await dispatch(
      saveProduct({ id: editing, product: { ...form, price: Number(form.price), stock: Number(form.stock) } }),
    )
    if (saveProduct.fulfilled.match(result)) {
      toast.success(wasEditing ? 'Product updated' : 'Product added', form.name)
      cancel()
    }
  }

  const destroy = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return
    const result = await dispatch(removeProduct(product._id))
    if (removeProduct.fulfilled.match(result)) toast.info('Product deleted', product.name)
  }

  return (
    <div className="animate-fade-up">
      <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">Admin</p>
      <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-sand-900 sm:text-3xl">Manage products</h1>
      <p className="mt-1.5 text-sm text-sand-500">
        Only administrators can change the catalog. Changes appear in the shop immediately.
      </p>

      {error && (
        <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brick-50 px-4 py-3 text-sm text-brick-700 ring-1 ring-brick-200/70">
          <AlertIcon className="mt-0.5 h-4.5 w-4.5 shrink-0" />
          {error}
        </p>
      )}

      {/* Add / edit form */}
      <form
        onSubmit={submit}
        className="mt-6 rounded-3xl border border-sand-200/90 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-sand-900">
            {editing ? 'Edit product' : 'Add a new product'}
          </h2>
          {editing && (
            <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 ring-1 ring-accent-100">
              Editing…
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-semibold text-sand-700" htmlFor="mp-name">
            Name *
            <input id="mp-name" required type="text" placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold text-sand-700" htmlFor="mp-price">
            Price ($) *
            <input id="mp-price" required type="number" min="0" step="0.01" placeholder="0.00" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold text-sand-700" htmlFor="mp-category">
            Category
            <input id="mp-category" type="text" placeholder="e.g. electronics" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold text-sand-700" htmlFor="mp-stock">
            Stock
            <input id="mp-stock" type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className={inputClass} />
          </label>
          <label className="block text-sm font-semibold text-sand-700 md:col-span-2" htmlFor="mp-image">
            Image URL
            <input id="mp-image" type="url" placeholder="https://…" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className={inputClass} />
          </label>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-sand-700" htmlFor="mp-desc">
              Description
            </label>
            <div className="mt-1.5 flex items-start gap-3">
              <textarea
                id="mp-desc"
                rows={3}
                placeholder="Short description shown on the product page…"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="flex-1 resize-y rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm text-sand-900 placeholder:text-sand-400 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100"
              />
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
                  alt=""
                  className="hidden h-24 w-24 shrink-0 rounded-2xl bg-sand-50 object-contain p-2 ring-1 ring-sand-200 sm:block"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-accent-600 to-cocoa-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
          >
            {saving ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" aria-hidden="true" />
                Saving…
              </>
            ) : editing ? (
              'Update product'
            ) : (
              <>
                <PlusIcon className="h-4 w-4" />
                Add product
              </>
            )}
          </button>
          {editing && (
            <button
              type="button"
              onClick={cancel}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-sand-300 bg-white px-5 py-3 text-sm font-semibold text-sand-600 transition hover:border-sand-400 hover:text-sand-800"
            >
              <XIcon className="h-4 w-4" />
              Cancel editing
            </button>
          )}
        </div>
      </form>

      {/* Catalog table */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-sand-200/90 bg-white shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 sm:px-6">
          <h2 className="font-display text-lg font-bold text-sand-900">Catalog</h2>
          <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-sand-600">
            {items.length} product{items.length === 1 ? '' : 's'}
          </span>
        </div>

        {loading ? (
          <div className="space-y-3 px-5 pb-6 sm:px-6" aria-label="Loading products">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-12 w-12 animate-pulse rounded-xl bg-sand-100" />
                <div className="h-4 flex-1 animate-pulse rounded-full bg-sand-100" />
                <div className="h-4 w-20 animate-pulse rounded-full bg-sand-100" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="px-6 pb-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sand-100 text-sand-400">
              <PackageIcon className="h-7 w-7" />
            </span>
            <p className="mt-3 text-sm font-medium text-sand-600">No products yet — add your first one above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-160 text-left text-sm">
              <thead>
                <tr className="border-y border-sand-100 bg-sand-50/80 text-xs tracking-wide text-sand-500 uppercase">
                  <th className="px-5 py-3 font-semibold sm:px-6">Product</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                  <th className="px-4 py-3 font-semibold">Stock</th>
                  <th className="px-5 py-3 text-right font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-100">
                {items.map((product) => (
                  <tr key={product._id} className="transition hover:bg-accent-50/40">
                    <td className="px-5 py-3 sm:px-6">
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-sand-50 p-1 ring-1 ring-sand-200/80">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt="" className="max-h-full w-auto object-contain" />
                          ) : (
                            <ImageIcon className="h-5 w-5 text-sand-300" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block max-w-72 truncate font-semibold text-sand-900">{product.name}</span>
                          <span className="block text-xs text-sand-400 capitalize">{product.category || 'Uncategorized'}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-sand-800 tabular-nums">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3">
                      <StockBadge stock={product.stock} />
                    </td>
                    <td className="px-5 py-3 sm:px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => edit(product)}
                          className="rounded-full bg-accent-50 px-3.5 py-1.5 text-[13px] font-semibold text-accent-700 ring-1 ring-accent-100 transition hover:bg-accent-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => destroy(product)}
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex items-center gap-1 rounded-full bg-brick-50 px-3.5 py-1.5 text-[13px] font-semibold text-brick-600 ring-1 ring-brick-100 transition hover:bg-brick-100"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
