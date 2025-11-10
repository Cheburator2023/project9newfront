import { Toolbar, AppBar, Collapse, Badge, Fab, Typography, Breadcrumbs, Link, Button } from '@material-ui/core'
import { ExpandLess, ExpandMore, SyncAlt } from '@material-ui/icons'
import React, { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import HeaderAccount from './Account'
import useStyles from './styles'

import subMenuByPath from './subMenuItems'

import MenuTabs from '../../../shared/View/Tabs'
import t from '../../../utils/translator/translatorFunc'

import { SUM_MF_PREFIX } from '../Layout/constants'

const filter = (groups) => (item) => {
  let check = true
  if (item.disable) {
    check = check && !item.disable.filter((g) => groups.includes(g)).length
  }
  if (item.filter) {
    check = check && item.allow.filter((g) => groups.includes(g)).length > 0
  }
  return check
}

const Header = ({ setHeaderMenuOpened, headerMenuOpened, mainMenuOpened, user }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const pathnameWithoutPrefix = pathname.substring(SUM_MF_PREFIX.length)

  const layoutMeta = subMenuByPath(pathnameWithoutPrefix) || { items: [], header: 'menu.notfound' }

  const classes = useStyles()

  const appBarClass = `${classes.appBar} ${mainMenuOpened ? classes.appBarShift : classes.appBarUnshift}`
  const tabsClass = `${classes.tabs} ${mainMenuOpened && classes.tabsOpen}`

  const handleSubMenu = () => setHeaderMenuOpened(!headerMenuOpened)

  const handleChange = (event, newValue) => {
    navigate(`${SUM_MF_PREFIX}${layoutMeta.items[newValue].to}`)
  }

  const getFilteredSubmenuItems = useCallback(
    (items) => {
      if (!user?.groups) {
        return []
      }

      return items.filter(filter(user.groups)).map((item) => ({ ...item, to: `${SUM_MF_PREFIX}${item.to}` }))
    },
    [user],
  )

  const handleClickOnSumRM = useCallback(() => {
    window.location.href = '/sum-rm'
  }, [navigate])
  const handleClickOnSA = useCallback(() => {
    window.location.href = '/smartAnketa'
  }, [navigate])

  return (
    <AppBar position="fixed" className={appBarClass} color="inherit">
      <Toolbar>
        <div>
          <Breadcrumbs aria-label="breadcrumb">
            {layoutMeta.header.map((h) => (
              <Typography color="textPrimary" key={`header.${h}`}>
                {t(h)}
              </Typography>
            ))}
          </Breadcrumbs>
        </div>
        <div className={classes.grow} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Button variant="outlined" className={classes.sumRMButton} onClick={handleClickOnSumRM}>
            <div className={classes.sumRMLabel}>Реестр моделей</div>
            <SyncAlt />
          </Button>
          <Button variant="outlined" className={classes.sumRMButton} onClick={handleClickOnSA}>
            <div className={classes.sumRMLabel}>Смарт анкета</div>
            <SyncAlt />
          </Button>
        </div>
        <div>
          <HeaderAccount user={user} />
        </div>
      </Toolbar>
      {layoutMeta.items.length > 1 && (
        <Badge
          badgeContent={
            <div className={classes.badgeContent}>
              <Fab onClick={handleSubMenu} color="default" size="small">
                {headerMenuOpened ? <ExpandLess /> : <ExpandMore />}
              </Fab>
            </div>
          }
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          classes={{
            badge: `${classes.badge} ${mainMenuOpened && classes.badgeShift}`,
          }}
        >
          <Collapse in={headerMenuOpened}>
            <MenuTabs
              value={
                layoutMeta.items.findIndex((v) => v.to === pathnameWithoutPrefix) === -1
                  ? 0
                  : layoutMeta.items.findIndex((v) => v.to === pathnameWithoutPrefix)
              }
              handleChange={handleChange}
              className={tabsClass}
              items={getFilteredSubmenuItems(layoutMeta.items)}
            />
          </Collapse>
        </Badge>
      )}
    </AppBar>
  )
}

export default Header
