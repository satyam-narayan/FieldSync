package com.fieldsync

//By Own
import android.os.Bundle
import com.facebook.react.ReactApplication
import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {
  //By Own
  override fun onCreate(savedInstanceState: Bundle?) {
    supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()
    super.onCreate(savedInstanceState)
    reloadIfDisplaySizeChanged()
  }

  /**
   * Changing "Display size" recreates this activity but keeps the JS runtime alive, so sizes
   * computed once at JS load (normalize(), screen-width constants) stay stale and layouts break.
   * Reloading the bundle recomputes them for the new density.
   */
  private fun reloadIfDisplaySizeChanged() {
    val densityDpi = resources.configuration.densityDpi
    if (lastDensityDpi != 0 && lastDensityDpi != densityDpi) {
      (application as ReactApplication).reactHost?.reload("Display size changed")
    }
    lastDensityDpi = densityDpi
  }

  //By Own
  private companion object {
    /** Survives activity recreation (same process); 0 means first launch. */
    var lastDensityDpi = 0
  }


  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "FieldSync"

  /**
   * Returns the instance of the [ReactActivityDelegate].
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)
}
